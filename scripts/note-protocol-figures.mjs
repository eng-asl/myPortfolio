import { ink, blue, gold, green, red, text, line, box, arrow, icon, saveFigure } from "./note-figure-kit.mjs";

const muted = "#42556a", outbound = "#145d97", data = "#20643e";
const label = (x, y, title, size = 19) => text(x, y, title, size, muted, 400);
const group = (y, body) => `<g transform="translate(0 ${y})">${body}</g>`;
function header(width, title) {
  const narrow = width === 390;
  return box(0, 0, width, narrow ? 46 : 56, gold, 0, 0) +
    text(narrow ? 16 : 26, narrow ? 30 : 37, title, narrow ? 19 : 26, ink, 700, "start");
}
function devices(w, y, left, right) {
  const m = w === 390, x = m ? 55 : 109;
  return [left, right].map(([type, title, color], i) => {
    const cx = i ? w - x : x;
    return icon(type, cx, y, color, m ? .61 : .95) +
      text(cx, y + (m ? 53 : 76), title, m ? 15 : 20);
  }).join("");
}

const endpoints = [["laptop", "Client", blue], ["server", "FTP server", green]];
function channels(m) {
  const w = m ? 390 : 900, x = m ? 56 : 110, top = m ? 207 : 116;
  const links = [
    ["Control · TCP 21", "Commands and status codes", outbound],
    ["Data · Separate TCP connection", "File transfers and directory listings", data]
  ].map(([title, detail, color], i) => {
    const y = top + i * (m ? 90 : 89), start = m ? x : 204;
    return text(w/2,y-13,title,m ? 17 : 22,color) + arrow(start,y,w-start,color) +
      line(`M${start+10} ${y-8}l-10 8 10 8`,color,3.5) +
      label(w/2,y+26,detail,m ? 16 : 20);
  }).join("");
  return [w,m ? 416 : 337,header(w,"FTP · Two TCP connections") +
    devices(w,m ? 93 : 149,...endpoints) + links +
    label(w/2,m ? 364 : 279,"USER   PASS   LIST   STOR   RETR   PORT   PASV",m ? 14 : 18) +
    text(w/2,m ? 394 : 311,"Both channels carry traffic in both directions.",m ? 15 : 20)];
}

function mode(m, passive) {
  const w = m ? 390 : 900, x = m ? 55 : 110, y = m ? 209 : 261;
  const rows = [
    ["51000", "Control · TCP 21", "21", outbound, false],
    ["", passive ? "PASV" : "PORT · Client port 51001", "", ink, false],
    ...(passive ? [["", "Server port 52000", "", ink, true]] : []),
    [passive ? "51002" : "51001", "Data connection", passive ? "52000" : "20", data, !passive]
  ];
  const step = m ? 65 : 72;
  const last = y+(rows.length-1)*step;
  const body = rows.map(([a, description, b, color, reverse],i) => {
    const yy=y+i*step, half=m ? 35 : 52, left=x+(a?half+3:3), right=w-left;
    return [a,b].map((port,index)=>!port?"":box((index?w-x:x)-half, yy-17, half*2,34,index?"#daf3ca":"#d6edff",7,2)+
      text(index?w-x:x,yy+6,port,m?15:19)).join("")+
      text(w/2, yy-13,description,m ? 16 : 21,color) + arrow(reverse?right:left, yy, reverse?left:right, color);
  }).join("");
  return [w,last+(m?110:126),
    header(w,passive?"Passive FTP · Client opens both":"Active FTP · Server opens data") +
    devices(w,m?92:126,...endpoints) +
    [x,w-x].map((xx,i)=>label(xx,m?166:226,i?"198.51.100.20":"192.0.2.10",m?13:18)+line(`M${xx} ${y-18}V${last}`,"#a2b0ba",2)).join("") +
    body + label(w/2,last+55,passive?"The server advertises a listening port.":"TCP 20 is the traditional server data port.",m?16:21) +
    label(w/2,last+(m?81:90),passive?"Both connections start on the client side.":"A client firewall may block incoming data.",m?15:19)];
}

function facts(m) {
  const cells=[
    ["folder",gold,"File operations","Transfer and organize files"],
    ["user",blue,"Authentication","Username and password"],
    ["lock",red,"Standard FTP","Cleartext transport"],
    ["user",green,"Anonymous FTP","Limited access if enabled"]
  ];
  return [m?390:900,m?362:176,cells.map(([kind,color,title,desc],i)=>{
    const x=m?53:112.5+i*225, y=m?49+i*88:52;
    return icon(kind,x,y,color,.73)+(m ?
      text(110,y-3,title,19,ink,700,"start")+text(110,y+23,desc,16,muted,400,"start"):
      text(x,119,title,20)+label(x,148,desc,16));
  }).join("")];
}
function overview(m) {
  const w=m?390:900, ht=m?288:254;
  const modes=[false,true].map((passive,i)=>{
    const y=m?200:120, lo=m?36:205, hi=w-lo;
    return group(i*ht, header(w,passive?"Passive FTP · Client opens both":"Active FTP · Server opens data")+
      devices(w,m?92:143,...endpoints) +
      text(w/2,y-12,"Control · TCP 21",m?16:21,outbound)+arrow(lo,y,hi,outbound)+
      label(w/2,y+(m?23:37),passive?"PASV · Server advertises its port":"PORT · Client advertises its port",m?15:20)+
      arrow(passive?lo:hi,y+(m?40:69),passive?hi:lo,data)+
      text(w/2,y+(m?63:98),passive?"Data · Client to server":"Data · Server to client",m?16:21,data));
  }).join("");
  return [w,ht*2+50,modes+label(w/2,ht*2+29,"Arrows show who starts each connection.",m?15:20)];
}
function sheet() {
  const sections=[channels(false),mode(false,false),mode(false,true),facts(false)];
  let y=0;
  const body=sections.map(([,height,content])=>{
    const part=group(y,content);
    y+=height;
    return part;
  }).join("");
  return [900,y,body];
}

function mail(m, incoming) {
  const w=m?390:900;
  const rows=incoming?[
    ["IMAP · Synchronize a mailbox","server","Mailbox","synced-devices","Devices","Folders, flags and message state","993 · Implicit TLS    /    143 · STARTTLS"],
    ["POP3 · Retrieve messages","server","Mailbox","mail-app","Local inbox","Download messages to the client","995 · Implicit TLS    /    110 · STLS"]
  ]:[
    ["01   Submit","mail-app","Mail app","server","Outgoing","SMTP submission","587 · STARTTLS    /    465 · Implicit TLS"],
    ["02   Relay","server","Outgoing","server","Receiving","SMTP · TCP 25","STARTTLS when negotiated"],
    ["03   Deliver","server","Receiving","mailbox","Mailbox","Local delivery","The message reaches the mailbox."]
  ];
  const ht=m?260:236;
  const body=rows.map(([heading,from,a,to,b,title,detail],i)=>{
    const lo=m?37:200, hi=w-lo, y=m?196:141, sync=incoming&&i===0, color=sync?outbound:data;
    return group(i*ht,header(w,heading)+devices(w,m?96:133,[from,a,from==="server"?gold:blue],[to,b,to==="mail-app"||to==="synced-devices"?blue:green])+
      text(w/2,y-14,title,m?17:23,color)+arrow(lo,y,hi,color)+(sync?arrow(hi,y+14,lo,color):"")+
      label(w/2,y+(sync?43:34),detail,m?15:20));
  }).join("");
  return [w,ht*rows.length+56,body+text(w/2,ht*rows.length+30,incoming?"POP3 can leave a copy on the server.":"Read the message using IMAP or POP3.",m?16:21)];
}
export function drawProtocolFigures() {
  const base="security/footprinting/";
  saveFigure(base+"ftp","ftp-two-channels",channels);
  saveFigure(base+"ftp","ftp-modes-overview",overview);
  saveFigure(base+"ftp","ftp-active-mode",m=>mode(m,false));
  saveFigure(base+"ftp","ftp-passive-mode",m=>mode(m,true));
  saveFigure(base+"ftp","ftp-quick-facts",facts);
  saveFigure(base+"ftp","ftp-overview-full",sheet,false);
  saveFigure(base+"smtp","smtp-mail-flow",m=>mail(m,false));
  saveFigure(base+"imap-pop3","imap-pop3-mail-access",m=>mail(m,true));
}
