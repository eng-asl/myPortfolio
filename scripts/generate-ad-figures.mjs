// Run with node scripts/generate-ad-figures.mjs. Geometry is shared across the
// scope illustrations so changing the search scope never moves an entry.
import { ink, blue, gold, green, paper, text, line, box, arrow, icon, saveFigure } from "./note-figure-kit.mjs";

const sky = "#dcefff",
  mint = "#e1f5d9",
  sand = "#fff0bf",
  muted = "#536477",
  grey = "#eef1f4";
const save = (id, draw) =>
  saveFigure("security/figures", "ad-" + id, (mobile) => {
    const w = mobile ? 390 : 900;
    const [height, body] = draw(w, mobile);
    return [w, height, body];
  });
const label = (x, y, value, size = 18) => text(x, y, value, size, muted, 500);
const wire = (d) => line(d, muted, 2.6);
const node = (x, y, width, name, fill, size, detail = "") =>
  box(x - width / 2, y, width, detail ? 68 : 42, fill, 7, 2.5) +
  text(x, y + 27, name, size) +
  (detail ? label(x, y + 53, detail, Math.min(size - 1, 20)) : "");
const fork = (x, y, left, right, bottom) => {
  const mid = (y + bottom) / 2;
  return wire(`M${x} ${y}V${mid}M${left} ${bottom}V${mid}H${right}V${bottom}`);
};
const device = (kind, x, y, fill, scale, name, size) =>
  icon(kind, x, y, fill, scale) + text(x, y + scale * 54 + size, name, size);

// The same people and computers appear in both of Mahmoud's scenarios.
for (const centralized of [false, true]) {
  save(centralized ? "central" : "local", (w, m) => {
    const left = m ? 68 : 143,
      right = m ? 245 : 584,
      dy = m ? 73 : 89;
    const size = m ? 15 : 22,
      top = m ? 47 : 59;
    const middle = top + 1.5 * dy,
      spine = right - (m ? 49 : 98);
    let s = wire(`M${spine} ${top}v${3 * dy}M${left} ${middle}H${spine}`);
    if (centralized) {
      s +=
        device("user", left, top - 8, blue, m ? 0.55 : 0.8, "Mahmoud", size) +
        icon("server", left, middle, gold, m ? 0.85 : 1.14) +
        text(left, middle + (m ? 65 : 89), "Domain account", size) +
        label(left, middle + (m ? 87 : 118), "Mohamed", size);
    } else {
      s +=
        device("user", left, middle, blue, m ? 0.66 : 1, "Mahmoud", size) +
        label(left, middle + (m ? 77 : 109), "IT admin", size);
    }
    for (let i = 0; i < 4; i++) {
      const y = top + i * dy;
      s +=
        wire(`M${spine} ${y}H${right}`) +
        icon(i === 3 ? "server" : "laptop", right, y, i === 3 ? green : blue, m ? 0.5 : 0.73) +
        text(
          right + (m ? 40 : 75),
          y + 5,
          centralized ? (i === 3 ? "Service" : "PC 0" + (i + 1)) : "Mohamed",
          size,
          ink,
          700,
          "start"
        );
    }
    return [2 * top + 3 * dy, s];
  });
}
save("network", (w, m) => {
  const a = w * 0.22,
    b = w * 0.78,
    y = m ? 201 : 243,
    size = m ? 16 : 24;
  return [
    y + (m ? 94 : 120),
    wire(`M${a} ${y}L${w / 2} 54L${b} ${y}Z`) +
      icon("server", w / 2, 61, gold, 0.86) +
      text(w / 2, 131, "AD DS", size) +
      device("laptop", a, y, blue, m ? 0.78 : 1.15, "Domain clients", size) +
      device("folder", b, y, green, m ? 0.83 : 1.15, "Resources", size) +
      box(w / 2 - 44, y - 16, 88, 32, paper, 2, 0) +
      text(w / 2, y + 6, "Access", m ? 15 : 19)
  ];
});

for (const full of [false, true]) {
  save(full ? "domain" : "departments", (w, m) => {
    const c = w / 2,
      span = (w - 18) / 3,
      size = m ? 15 : 22,
      y = full ? 145 : 105;
    let s = fork(c, y - 40, c - span, c + span, y) + wire(`M${c} ${y - 32}V${y}`);
    if (full) {
      s = box(6, 6, w - 12, y + 257, paper, 10, 2) + s;
      s += node(c, 37, m ? 234 : 350, "Domain controller", sand, size, "company.local");
    } else s += node(c, 23, m ? 168 : 240, "company.local", sky, size);
    ["HR", "IT", "Finance"].forEach((dept, i) => {
      const x = c + (i - 1) * span;
      s +=
        box(x - span / 2 + 5, y, span - 10, full ? 186 : 125, sand, 7, 2.4) + text(x, y + 29, dept + " OU", size);
      if (full) {
        ["Users", "Computers", "Security group"].forEach((t, j) => {
          s += node(x, y + 40 + j * 47, span - 22, t, j === 2 ? mint : paper, m ? 13 : 19);
        });
        s += wire(`M${x} ${y + 187}v23`);
      } else {
        ["user", "laptop"].forEach((kind, j) => {
          s +=
            icon(kind, x - span * 0.295, y + 58 + j * 40, blue, m ? 0.225 : 0.38) +
            text(
              x + span * 0.1,
              y + 64 + j * 40,
              j ? dept.slice(0, 3).toUpperCase() + "-PC01" : ["Abdullah", "Mahmoud", "Mohamed"][i],
              m ? 13 : 19
            );
        });
      }
    });
    if (full) s += node(c, y + 210, w - 34, "Shared files, databases and printers", mint, size);
    return [y + (full ? 275 : 151), s];
  });
}

save("forest", (w, m) => {
  const a = w * 0.34,
    b = w * 0.83,
    l = w * 0.18,
    r = w * 0.5,
    size = m ? 15 : 22;
  return [
    384,
    fork(w / 2, 87, a, b, 124) +
      fork(a, 192, l, r, 228) +
      wire(`M${l} 270v42`) +
      node(w / 2, 19, w * 0.55, "Forest", sky, size, "company.com") +
      node(a, 124, w * 0.51, "Tree 01", mint, size, "company.com") +
      node(b, 124, w * 0.305, "Tree 02", mint, size, "subsidiary.com") +
      node(l, 228, w * 0.31, "eg.company.com", sky, m ? 13 : 20) +
      node(r, 228, w * 0.31, "eu.company.com", sky, m ? 13 : 20) +
      node(l, 312, w * 0.31, "HR OU", sand, size) +
      wire(`M${w * 0.335} 333h${w * 0.04}`) +
      label(w * 0.675, 338, "Users, groups and computers", m ? 14 : 20)
  ];
});

save("branches", (w, m) => {
  const size = m ? 15 : 22;
  let s = fork(w / 2, 63, w * 0.255, w * 0.745, 103) + node(w / 2, 21, w * 0.45, "company.com", sky, size);
  for (const [i, city] of ["Cairo", "Alexandria"].entries()) {
    const x = w * (0.255 + 0.49 * i),
      width = w * 0.455;
    s +=
      box(x - width / 2, 103, width, 202, sand, 9, 2.5) +
      text(x, 134, city + " OU", size) +
      node(x, 149, width - 18, "Users", paper, size, i ? "Mahmoud, Ali" : "Mohamed, Ahmed") +
      node(x, 224, width - 18, "Computers", sky, size, i ? "PC-03, PC-04" : "PC-01, PC-02");
  }
  return [324, s];
});

save("replication", (w, m) => {
  const x = w * 0.18,
    y = w * 0.82,
    size = m ? 15 : 23;
  let s =
    text(w / 2, 35, "company.com", size) +
    label(w / 2, 103, "Replication", size) +
    arrow(x + 46, 122, y - 46) +
    arrow(y - 46, 151, x + 46);
  for (const [i, c] of [x, y].entries()) {
    s +=
      icon("server", c, 125, gold, m ? 0.86 : 1.15) +
      text(c, 208, "DC0" + (i + 1), size) +
      label(c, 235, "AD DS", size) +
      node(c, 253, w * 0.3, "NTDS.dit", mint, size);
  }
  return [318, s];
});

// Message sequence diagrams use time vertically and participants horizontally.
function messages(id, people, exchanges, kdc = false) {
  save(id, (w, m) => {
    const n = people.length,
      step = (w - (m ? 98 : 220)) / (n - 1);
    const x = (i) => (m ? 49 : 110) + i * step,
      top = kdc ? 50 : 18;
    const space = m ? 56 : 65,
      baseline = top + (m ? 100 : 121),
      end = baseline + exchanges.length * space + 12;
    let s = kdc
      ? box(x(1) - step * 0.46, 8, step * 1.92, top + (m ? 88 : 111), sand, 9, 2.5) +
        text(w / 2, 34, "KDC", m ? 17 : 22)
      : "";
    for (const [i, name] of people.entries()) {
      s +=
        device(
          i ? "server" : "laptop",
          x(i),
          top + 39,
          !i ? blue : name === "File server" ? green : gold,
          m ? 0.55 : 0.75,
          name,
          m ? 15 : 21
        ) + wire(`M${x(i)} ${baseline}V${end}`);
    }
    exchanges.forEach(([a, b, name], i) => {
      const y = baseline + (i + 1) * space - 10,
        mid = (x(a) + x(b)) / 2;
      const size = m ? (n === 4 ? 14 : 15) : 20;
      const width = name.length * size * 0.55 + 12;
      s +=
        box(mid - width / 2, y - size - 10, width, size + 7, paper, 0, 0) +
        text(mid, y - 8, name, size) +
        arrow(x(a), y, x(b), a < b ? "#126ba2" : "#29703d");
    });
    return [end + 21, s];
  });
}
messages(
  "ntlm",
  ["Client", "File server", "DC"],
  [
    [0, 1, "Request"],
    [1, 0, "Challenge"],
    [0, 1, "Response"],
    [1, 2, "Validation"],
    [2, 1, "Result"]
  ]
);
messages(
  "kerberos",
  ["Client", "AS", "TGS", "File server"],
  [
    [0, 1, "Sign-in"],
    [1, 0, "TGT"],
    [0, 2, "TGT + service request"],
    [2, 0, "Service ticket"],
    [0, 3, "Present service ticket"]
  ],
  true
);
messages(
  "bind",
  ["LDAP client", "LDAP server"],
  [
    [0, 1, "Bind request"],
    [1, 0, "Bind response"],
    [0, 1, "Search request"],
    [1, 0, "Search results"]
  ]
);

save("identities", (w, m) => {
  const size = m ? 16 : 22;
  return [
    235,
    wire(`M${w / 2} 27V206`) +
      device("laptop", w / 4, 78, blue, 0.93, "Local account", size) +
      device("server", w * 0.75, 78, gold, 0.93, "Domain account", size) +
      label(w / 4, 193, "DESKTOP01\\Mohamed", m ? 15 : 22) +
      label(w * 0.75, 193, "COMPANY\\Mohamed", m ? 15 : 22)
  ];
});
save("sid", (w, m) => {
  const x = w * 0.397,
    y = w * 0.884,
    size = m ? 16 : 24;
  return [
    176,
    node(x, 26, w * 0.747, "S-1-5-21-111111-222222-333333", sky, m ? 16 : 26) +
      text(w * 0.782, 54, "-", size) +
      node(y, 26, w * 0.175, "1002", sand, size) +
      wire(`M${x} 69v40M${y} 69v40`) +
      text(x, 140, "Computer or domain SID", size) +
      text(y, 140, "RID", size)
  ];
});
save("groups", (w, m) => {
  const size = m ? 16 : 23;
  let s = "";
  for (const [i, names] of [
    ["Domain", "Enterprise", "Schema"],
    ["Backup", "Server", "Account", "Print"]
  ].entries()) {
    const y = 17 + i * 141,
      step = (w - 32) / names.length;
    s += box(12, y, w - 24, 125, i ? mint : sky, 9, 2.5) + text(w / 2, y + 32, i ? "Operators" : "Admins", size);
    names.forEach((name, j) => {
      const x = 16 + step * (j + 0.5);
      s +=
        icon(
          [
            ["server", "library", "file"],
            ["memory", "server", "user", "log"]
          ][i][j],
          x,
          y + 68,
          i ? green : blue,
          0.46
        ) + text(x, y + 110, name, size);
    });
  }
  return [300, s];
});
save("credentials", (w, m) => {
  const size = m ? 16 : 22;
  let s = "";
  for (const [i, deviceName] of ["Windows workstation", "Domain controller"].entries()) {
    const y = 18 + i * 156,
      x = w * 0.18;
    s +=
      box(14, y, w - 28, 140, i ? sand : sky, 8, 2.5) +
      icon(i ? "server" : "laptop", x, y + 70, i ? gold : blue, m ? 0.65 : 1) +
      text(w * 0.635, y + 37, deviceName, size) +
      label(w * 0.635, y + 77, i ? "NTDS.dit · Directory data" : "SAM · Local accounts", size) +
      label(w * 0.635, y + 111, i ? "Domain identities" : "LSASS · Logon sessions", size);
  }
  return [331, s];
});

save("client", (w, m) => {
  const a = w * 0.18,
    b = w * 0.82,
    size = m ? 16 : 22;
  return [
    246,
    device("laptop", a, 96, blue, m ? 0.73 : 1.05, "Application", size) +
      device("server", b, 96, gold, m ? 0.73 : 1.05, "DC", size) +
      arrow(a + (m ? 62 : 102), 87, b - (m ? 62 : 102)) +
      label(w / 2, 69, "Request", size) +
      arrow(b - (m ? 62 : 102), 122, a + (m ? 62 : 102)) +
      label(w / 2, 152, "Response", size) +
      text(a, 216, "LDAP client", size) +
      text(b, 216, "AD DS", size)
  ];
});

for (const names of [false, true]) {
  save(names ? "names" : "dit", (w, m) => {
    const size = m ? 16 : 22,
      y = names ? 90 : 64;
    let s =
      node(w / 2, 22, w * 0.65, "company.local", sky, size, names ? "DC=company,DC=local" : "") +
      fork(w / 2, y, w / 4, w * 0.75, y + 36);
    for (const [i, ou] of ["HR", "IT"].entries()) {
      const x = w * (0.25 + i * 0.5),
        width = w * 0.43;
      const entries = names ? ["CN=John Smith"] : i ? ["Ahmed", "Michael"] : ["John", "David"];
      s += node(x, y + 36, width, names ? "OU=" + ou : ou + " OU", sand, size);
      entries.forEach((entry, j) => {
        const top = y + 109 + 60 * j;
        s +=
          wire(`M${x - width * 0.43} ${y + 78}V${top + 21}H${x}`) +
          node(x + width * 0.08, top, width * 0.84, entry, mint, size);
      });
    }
    return [y + (names ? 178 : 239), s];
  });
}
save("dn", (w, m) => {
  const size = m ? 16 : 23;
  let s = wire(`M${w * 0.325} 54V217`);
  [
    ["DC=company,DC=local", "3 · Domain", sky],
    ["OU=HR", "2 · Department", sand],
    ["CN=John Smith", "1 · User", mint]
  ].forEach(([name, meaning, color], i) => {
    const y = 22 + 80 * i;
    s += node(w * 0.325, y, w * 0.56, name, color, size) + text(w * 0.796, y + 27, meaning, size);
  });
  return [248, s];
});
save("base", (w, m) => {
  const size = m ? 15 : 22;
  let s = wire(`M${w / 2} 17V270`);
  for (const [i, name] of ["Single entry", "HR subtree"].entries()) {
    const x = w * (0.25 + i * 0.5),
      offset = w * 0.112;
    s +=
      text(x, 35, name, size) +
      wire(`M${x} 95v35`) +
      fork(x, 172, x - offset, x + offset, 209) +
      node(x, 57, w * 0.376, "company.local", sky, size) +
      node(x, 130, w * 0.3, "HR", i ? green : grey, size) +
      node(x - offset, 209, w * 0.2, "John", green, size) +
      node(x + offset, 209, w * 0.2, "David", i ? green : grey, size);
  }
  return [285, s];
});
const scopes = { base: ["HR"], one: ["John", "Payroll"], sub: ["HR", "John", "Payroll", "David"] };
for (const [scope, included] of Object.entries(scopes)) {
  save("scope-" + scope, (w, m) => {
    const size = m ? 16 : 22,
      hr = w * 0.331,
      it = w * 0.82,
      payroll = w * 0.485;
    const entry = (x, y, name) =>
      node(x, y, w * 0.29, name === "Payroll" ? "Payroll OU" : name, included.includes(name) ? green : grey, size);
    return [
      393,
      fork(w / 2, 62, hr, it, 107) +
        fork(hr, 149, w * 0.176, payroll, 195) +
        wire(`M${it} 149V195M${payroll} 237v42`) +
        node(w / 2, 20, w * 0.5, "company.local", sky, size) +
        box(hr - w * 0.145 - 5, 102, w * 0.29 + 10, 52, blue, 10, 2) +
        entry(hr, 107, "HR") +
        entry(it, 107, "IT") +
        entry(w * 0.176, 195, "John") +
        entry(payroll, 195, "Payroll") +
        entry(it, 195, "Ahmed") +
        entry(payroll, 279, "David") +
        box(w * 0.15, 351, 20, 20, blue, 4, 2) +
        text(w * 0.34, 367, "Base DN", size) +
        box(w * 0.56, 351, 20, 20, green, 4, 2) +
        text(w * 0.75, 367, "In scope", size)
    ];
  });
}
save("partitions", (w, m) => {
  const size = m ? 16 : 23;
  let s =
    box(13, 14, w - 26, 332, grey, 10, 2.5) +
    icon("server", w * 0.17, 56, gold, 0.6) +
    text(w * 0.57, 64, "AD DS · NTDS.dit", size);
  [
    ["Domain", "Users, computers, groups and OUs", sky],
    ["Configuration", "Forest settings, sites and services", sand],
    ["Schema", "Object classes and attributes", mint]
  ].forEach(([title, detail, fill], i) => {
    s += node(w / 2, 100 + i * 78, w - 60, title, fill, size, detail);
  });
  return [360, s];
});
