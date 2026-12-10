// Run with node scripts/generate-reading-figures.mjs from the project root.
import { ink, blue, gold, green, red, paper, text, line, box, arrow, icon, saveFigure } from "./note-figure-kit.mjs";
import { drawProtocolFigures } from "./note-protocol-figures.mjs";
import { drawWaveforms } from "./note-waveforms.mjs";

const save = (id, draw) => saveFigure("security/figures", id, draw);

// A sequence uses arrows. Independent observations share a baseline without arrows.
function row(id, nodes, sequence = true) {
  save(id, mobile => {
    const w = mobile ? 390 : 900, h = mobile ? nodes.length*120 + 16 : 238;
    const spacing = 900/nodes.length;
    return [w,h,nodes.map(([type,title,label,color],i)=>{
      const x = mobile ? 70 : (i+.5)*spacing, y = mobile ? 68+i*120 : 89;
      const connector = !sequence || i === 0 ? "" : mobile
        ? line(`M70 ${y-68}v16m-6 -6 6 6 6-6`,ink,3) : arrow(x-spacing+88,y,x-88);
      return connector+icon(type,x,y,color,mobile ? .81 : 1.12)+(mobile
        ? text(142,y-4,title,21,ink,700,"start")+text(142,y+22,label,17,"#3e5266",400,"start")
        : text(x,182,title,25)+text(x,211,label,20,"#3e5266",400));
    }).join("\n")];
  });
}
row("network-roles", [["laptop","Workstation","Network A",blue],["server","Pivot host","Interfaces A and B",gold],["server","Internal host","Network B",green]], false);
row("pe-file", [["window","Source code","Program text",blue],["file","Object file","Compiler output",gold],["file","PE image","Linker output",green]]);
row("imports", [["file","Import","Library and function",blue],["library","Loaded DLL","Resolved function",gold],["memory","IAT","Function address",green]]);
row("entry-point", [["memory","Image base","Start of the image",blue],["chip","Entry point","Base + entry RVA",gold],["window","main()","After runtime setup",green]]);
save("callback", m => {
  const w=m?390:900, a=w/6, size=m?15:24;
  const node=(x,y,c,first,last)=> box(x-a+14,y-37,2*a-28,74,c,8,m?2:3)+
    text(x,y-3,first,size)+text(x,y+size+1,last,size);
  return [w,319,text(20,34,"Direct function call",m?18:23,ink,700,"start")+
    line("M18 158H"+(w-18),"#cad3dc",2)+text(20,194,"Callback execution",m?18:23,ink,700,"start")+
    [92,256].map(y=>node(a,y,blue,"Your","program")+node(5*a,y,green,"Your","function")).join("")+
    arrow(2*a-10,92,4*a+9)+arrow(2*a-10,256,2*a+9)+node(3*a,256,gold,"Windows","API")+arrow(4*a-10,256,4*a+9)];
});
row("permissions", [["memory","Code · RX","Read and execute",blue],["memory","Data · RW","Read and write",gold],["memory","Constants · R","Read only",green]], false);
row("reports", [["file","scan.nmap","Normal text",blue],["file","scan.xml","Structured XML",gold],["file","scan.gnmap","Grepable text",green]], false);

function exchange(id, labels) {
  save(id,m=>{
    const w = m ? 390 : 900, a = m ? 56 : 134, b = w-a, y = m ? 62 : 82;
    const top = y+(m ? 93 : 100), step = m ? 60 : 56, bottom = top+(labels.length-1)*step+25;
    const names = id === "echo" ? ["Host A","Host B"] : ["Client","Server"];
    return [w,bottom+10,icon("laptop",a,y,blue,m ? .69 : 1.05)+icon("server",b,y,green,m ? .74 : 1.05)+
      text(a,y+(m ? 57 : 77),names[0],m ? 17 : 23)+text(b,y+(m ? 57 : 77),names[1],m ? 17 : 23)+
      [a,b].map(x=>line(`M${x} ${top-12}V${bottom}`,"#9daab7",2)).join("")+
      labels.map((label,i)=>{
        const v = top+i*step, toServer = i%2===0, col = toServer ? "#125c9e" : "#236439";
        return arrow(toServer?a:b,v,toServer?b:a,col)+text(w/2,v-11,label,m ? 17 : 23,col);
      }).join("")];
  });
}
exchange("echo",["ICMP Echo Request","ICMP Echo Reply"]);
exchange("tcp",["SYN","SYN / ACK","ACK"]);
exchange("udp",["Datagram","Optional reply"]);

save("page-map",m=>{
  const w = m ? 390 : 900, mid=w/2, gap=m?125:285;
  return [w,270,[0,1].map(i=>{
    const y=76+i*118, c=i?green:blue;
    return box(mid-gap-(m?57:110),y-42,m?114:220,84,c,9,3)+
      text(mid-gap,y-6,"Process "+(i?"B":"A"),m?17:23)+text(mid-gap,y+20,"0x4000",m?17:21,ink,400)+
      arrow(mid-gap+(m?59:112),y,mid+gap-(m?59:112))+
      text(mid,y-13,"Page table "+(i?"B":"A"),m?13:20)+
      box(mid+gap-(m?57:110),y-42,m?114:220,84,paper,9,3)+
      text(mid+gap,y-6,"RAM",m?17:23)+text(mid+gap,y+20,i?"Frame 31":"Frame 12",m?16:21,ink,400);
  }).join("")];
});
save("ports",m=>{
  const w=m?390:900, top=m?152:46, x=m?20:315;
  return [w,top+258,icon("server",m?195:134,m?60:134,blue,m?.82:1.22)+
    text(m?195:134,m?128:233,"Host B",m?19:24)+
    (m?"":line("M190 134h68M258 46v192",ink,3))+
    ["22   SSH","80   HTTP","443   HTTPS","3306   MySQL"].map((label,i)=>{
      const y=top+64*i, a=m?248:643;
      return (m?"":line(`M258 ${y}H315`,ink,3))+
        box(x,y-24,m?200:290,48,paper,7,2.5)+text(x+(m?100:145),y+7,label,m?19:23)+
        line(`M${x+(m?200:290)} ${y}H${a}`,ink,2.5)+box(a,y-24,m?121:195,48,i<2?green:red,7,2.5)+
        text(a+(m?60:97),y+7,i<2?"Open":"Closed",m?19:23);
    }).join("")];
});

drawProtocolFigures();
drawWaveforms();
