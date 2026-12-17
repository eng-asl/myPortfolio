import { ink, blue, gold, text, line, arrow, saveFigure } from "./note-figure-kit.mjs";

const amber = "#ad6400", ocean = "#1166a4";
const dash = (path, color) => `<g stroke-dasharray="8 6">${line(path,color,2.4)}</g>`;

// Keep the scales and labels in the same coordinate system as the sampled curves.
function plot(id, mobile) {
  const phase=id==="phase-shift", rectified=id==="half-wave-area";
  const width=mobile?390:900, height=mobile?322:432;
  const left=mobile?42:84, right=width-(mobile?25:55), span=right-left;
  const origin=rectified ? (mobile?205:280) : (mobile?153:201);
  const amp=rectified ? (mobile?136:190) : (mobile?85:122);
  const size=mobile?15:21, stroke=mobile?3:4;
  const x=t=>left+t*span, y=v=>origin-amp*v;
  const point=(t,v)=>x(t).toFixed(2)+" "+y(v).toFixed(2);
  const curve=(fn,start=0,end=1)=>"M"+Array.from({length:241},(_,i)=>{
    const t=start+(end-start)*i/240;
    return point(t,fn(t));
  }).join("L");
  const sine=t=>Math.sin((rectified||phase?2:4)*Math.PI*t);
  const grid=Array.from({length:17},(_,i)=>line(`M${x(i/16)} 44V${rectified?origin:origin+amp+12}`,"#d8e0e6",1)).join("")+
    Array.from({length:rectified?5:9},(_,i)=>line(`M${left} ${y(1-i/4)}H${right}`,"#d8e0e6",1)).join("");
  const axes=line(`M${left} ${rectified?origin:origin+amp+12}V37l-6 9m6 -9 6 9`,ink,2.4)+
    line(`M${left} ${origin}H${right+10}l-9 -5m9 5-9 5`,ink,2.4);
  let body=grid;
  if (phase) {
    body+=axes+line(curve(sine),amber,stroke)+line(curve(t=>Math.cos(2*Math.PI*t)),ocean,stroke);
    for (const v of [1,0,-1]) body+=text(left-10,y(v)+5,v===1?"+1":String(v),size,ink,600,"end");
    for (let i=0;i<=4;i++) body+=text(x(i/4),origin+amp+39,i*90+"°",size);
    const top=y(1)-20;
    body+=arrow(left+4,top,x(.25)-2)+line(`M${left+14} ${top-8}l-10 8 10 8`,ink,3)+
      line(`M${x(.25)} ${top-3}V${y(1)-4}`,ink,2)+text(x(.125),top-9,"90°",size)+
      text(x(.42),y(.94),"sin θ",size+2,amber)+text(x(.18),y(-.52),"cos θ",size+2,ocean);
  } else if (rectified) {
    body+=`<path d="${curve(sine,0,.5)}Z" fill="${gold}" fill-opacity=".52"/>`+axes+
      line(curve(sine,0,.5)+`H${right}`,amber,stroke)+
      dash(`M${left} ${y(1)}H${x(.25)}`,ink)+dash(`M${left} ${y(1/Math.PI)}H${right}`,ocean)+
      text(left-8,y(1)+6,"Vₚ",size+1,ink,700,"end")+text(x(.25),y(.58),"A<tspan baseline-shift='sub' font-size='72%'>θ</tspan>",size+6)+
      text(x(.77),y(1/Math.PI)-12,"V<tspan baseline-shift='sub' font-size='72%'>avg</tspan> = Vₚ / π",size+1,ocean)+text(left,24,"v(θ)",size)+
      ["0","π","2π"].map((tick,i)=>text(x(i/2),origin+24,tick,size)).join("")+
      line(`M${left} ${origin+35}v8H${right}v-8`,ink,2)+
      text(x(.5),origin+67,"2π radians",size)+text(x(.5),height-17,"V<tspan baseline-shift='sub' font-size='72%'>avg</tspan> = A<tspan baseline-shift='sub' font-size='72%'>θ</tspan> / (2π) = Vₚ / π",size+3);
  } else {
    for (let i=0;i<4;i++) {
      const sign=i%2===0?1:-1;
      body+=`<path d="${curve(sine,i/4,(i+1)/4)}Z" fill="${sign>0?gold:blue}" fill-opacity=".52"/>`+
        text(x((i+.5)/4),y(.36*sign)+8,sign>0?"+":"−",size+11);
    }
    body+=axes+line(curve(sine),amber,stroke)+dash(`M${left} ${y(Math.SQRT1_2)}H${right}`,ocean)+
      text(x(.125),y(1)-12,"Peak",size+1,amber)+text(x(.92),y(Math.SQRT1_2)-10,"RMS",size+1,ocean)+
      text(left+4,23,"Voltage",size,ink,700,"start")+text(right,origin-12,"Time",size,ink,700,"end")+
      text(x(.5),height-25,"Mean (average) = 0",size+3);
  }
  return [width,height,body];
}

export function drawWaveforms() {
  for (const id of ["phase-shift","values-shaded","half-wave-area"]) {
    saveFigure("electronics/rms-peak-average",id,m=>plot(id,m));
  }
}
