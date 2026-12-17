import { mkdirSync, writeFileSync } from "node:fs";

const ink = "#192535", blue = "#62bcff", gold = "#ffcb43", green = "#92d775", red = "#ff9585";
const paper = "#fcfcfa";
const text = (x, y, value, size = 22, color = ink, weight = 700, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${value}</text>`;
const line = (d, stroke = ink, width = 4) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const box = (x, y, w, h, fill, r = 6, sw = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`;
const dot = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/>`;
const arrow = (x, y, end, color = ink) => {
  const dir = Math.sign(end - x);
  return line(`M${x} ${y}H${end}m${-10*dir} -8L${end} ${y}l${-10*dir} 8`, color, 3.5);
};
function icon(kind, x, y, color, scale = 1) {
  const symbols = {
    mailbox: box(-40, -30, 80, 60, color, 6)+line("M-37 -25L0 3L37 -25M-37 26L-11 -5M37 26L11 -5",ink,3),
    folder: '<path d="M-48 35V-34H-9L1 -23H48V35Z" fill="'+color+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>'+line("M-46 -10H46"),
    lock: line("M-21 -2V-19A21 21 0 0 1 21 -19V-2",ink,7)+box(-33,-6,66,49,color)+dot(0,12,6)+line("M0 15V25",ink,5),
    user: '<circle cx="0" cy="-20" r="20" fill="'+color+'" stroke="'+ink+'" stroke-width="4"/><path d="M-37 38A37 32 0 0 1 37 38Z" fill="'+color+'" stroke="'+ink+'" stroke-width="4"/>',
    laptop: box(-54,-40,108,70,color,7)+box(-45,-31,90,51,"#e8f6ff",3,3)+
      line("M-14 -14l-10 9 10 9M14 -14l10 9-10 9M4 -18l-8 26",ink,3)+
      `<path d="M-54 30H54L68 47H-68Z" fill="${color}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`+line("M-13 38h26"),
    server: box(-40,-49,80,98,color,8)+[-39,-15,9].map(v=>box(-32,v,64,18,"#ffffff",3,3)+dot(22,v+9)+line(`M-23 ${v+9}h22`,ink,3)).join("")+line("M-24 37h48",ink,3),
    file: `<path d="M-36 -46H10L36 -20V46H-36Z" fill="${color}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`+
      line("M10 -46v26h26M-21 -6h41M-21 9h41M-21 24H5"),
    memory: box(-55,-28,110,56,color,5)+[-43,-20,3,26].map(v=>box(v,-17,17,27,ink,2,1)).join("")+
      Array.from({length:10},(_,i)=>line(`M${-45+i*10} 20v8`,ink,3)).join(""),
    window: box(-52,-40,104,80,paper,7)+box(-52,-40,104,20,color,5,3)+dot(-41,-30)+dot(-31,-30)+
      line("M-33 -2l12 10-12 10M-10 20h30"),
    log: box(-37,-43,74,92,color)+box(-17,-50,34,15,paper,4,3)+[-15,4,23].map(v=>line(`M-24 ${v}l4 4 8-9M-3 ${v}h27`,ink,3)).join(""),
    library: [-40,-14,12].map(v=>box(v,-38,23,76,color,3)+line(`M${v+6} -24h11M${v+6} 25h11`,ink,3)).join(""),
    chip: box(-38,-38,76,76,color,7)+box(-24,-24,48,48,paper,4,3)+[-24,-8,8,24].map(v=>line(`M${v} -48v10M${v} 38v10M-48 ${v}h10M38 ${v}h10`,ink,3)).join("")+text(0,6,"CPU",16)
  };
  if (kind === "mail-app" || kind === "synced-devices") {
    const envelope = '<g transform="translate(0 -5) scale(.51)">' + symbols.mailbox + '</g>';
    const phone = box(29,-18,29,54,green,5,3)+box(33,-12,21,37,paper,1,1)+dot(44,30,2);
    symbols[kind] = symbols.laptop + box(-42,-28,84,45,"#e8f6ff",0,0) + envelope +
      (kind === "synced-devices" ? phone : "");
  }
  if (!symbols[kind]) throw Error(kind);
  return `<g transform="translate(${x} ${y}) scale(${scale})">${symbols[kind]}</g>`;
}

export { ink, blue, gold, green, red, paper, text, line, box, arrow, icon };

export function saveFigure(dir, id, draw, responsive = true) {
  const folder = "public/media/notes/" + dir;
  mkdirSync(folder, { recursive: true });
  for (const mobile of responsive ? [false, true] : [false]) {
    const [width,height,body] = draw(mobile);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial, sans-serif">
<rect width="100%" height="100%" fill="${paper}"/>
${body}
</svg>\n`;
    writeFileSync(`${folder}/${id}${mobile ? "-mobile" : ""}.svg`, svg);
  }
}
