import React from "react";
import styles from "./SecurityNotes.module.css";

import type { StudyDiagramKind } from "@/types/security-notes";
export type { StudyDiagramKind } from "@/types/security-notes";
type Node = { x: number; y: number; title: string; lines: string[]; color?: string };
const blue = "#55b8ee", gold = "#e3aa40", green = "#79c5a4";

function Box({ x, y, title, lines, color = gold }: Node) {
  return <g><rect x={x} y={y} width="208" height="112" rx="8" fill="#111820" stroke={color} strokeWidth="2" />
    <text x={x + 104} y={y + 31} textAnchor="middle" fill={color} fontSize="18" fontWeight="700">{title}</text>
    {lines.map((line, index) => <text key={index} x={x + 104} y={y + 61 + index * 23} textAnchor="middle" fill="#e9edf3" fontSize="16">{line}</text>)}
  </g>;
}
function Arrow({ from, to, label, color = green }: { from: [number, number]; to: [number, number]; label?: string; color?: string }) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const points = [0.55, -0.55].map(offset => `${to[0] - 11 * Math.cos(angle + offset)},${to[1] - 11 * Math.sin(angle + offset)}`);
  return <g><path d={`M${from.join(",")} L${to.join(",")}`} fill="none" stroke={color} strokeWidth="3" />
    <polyline points={`${points[0]} ${to.join(",")} ${points[1]}`} stroke={color} strokeWidth="3" fill="none" />
    {label && <text x={(from[0] + to[0]) / 2} y={(from[1] + to[1]) / 2 - 14} textAnchor="middle" fill={color} fontSize="16">{label}</text>}
  </g>;
}

const flows: Record<Exclude<StudyDiagramKind, "study-handler">, { title: string; nodes: Array<Omit<Node, "x" | "y">>; footer: string[] }> = {
  "study-session": { title: "CONSOLE → SESSION → SYSTEM SHELL", nodes: [
    { title: "MSFCONSOLE", lines: ["Modules + jobs", "Choose a session"], color: blue },
    { title: "METERPRETER", lines: ["Session commands", "Identity + system info"] },
    { title: "WINDOWS SHELL", lines: ["OS commands", "Inherited privileges"] }
  ], footer: ["Background returns to the console; ending the session closes that channel.", "A running job and an established session are different states."] },
  "study-payload": { title: "PAYLOAD BYTES ≠ OUTPUT CONTAINER", nodes: [
    { title: "SELECT", lines: ["Platform + architecture", "Payload behavior"], color: blue },
    { title: "BYTE CONSTRAINTS", lines: ["Bad characters", "Encoding if required"] },
    { title: "FORMAT", lines: ["raw / source / exe", "Save the artifact"], color: green }
  ], footer: ["NOPs relate to execution layout; variable names relate to source output.", "Encoding, padding, and file size do not establish detection bypass."] },
  "study-callback": { title: "FUNCTION CALLBACK ≠ NETWORK CALLBACK", nodes: [
    { title: "APPLICATION", lines: ["Registers a function", "with an API"], color: blue },
    { title: "OS / API", lines: ["Event or enumeration", "Invokes the callback"] },
    { title: "FUNCTION", lines: ["Runs in its context", "Returns per contract"], color: green }
  ], footer: ["This function call does not imply any network connection.", "A network callback separately describes target → listener communication."] },
  "study-loader": { title: "STATIC READING: SEPARATE THE EVIDENCE", nodes: [
    { title: "ARTIFACT", lines: ["Source + stored data", "Record identity"], color: blue },
    { title: "CODE PATHS", lines: ["Transformations", "API + memory use"] },
    { title: "CLAIMS", lines: ["Observed / inferred", "Runtime unknowns"], color: green }
  ], footer: ["A comment, cast, or success message is not an execution trace.", "Reviewed source is not automatically identical to a shipped binary."] },
  "study-analysis": { title: "TWO VIEWS OF THE SAME ARTIFACT", nodes: [
    { title: "STATIC", lines: ["Without execution", "Bytes / source / imports"], color: blue },
    { title: "ARTIFACT", lines: ["Hash + version", "Test conditions"] },
    { title: "DYNAMIC", lines: ["Observed execution", "Process / memory / I/O"], color: green }
  ], footer: ["Static evidence describes possible behavior; dynamic evidence shows a path.", "Not detected, not scanned, and scan failed are different outcomes."] },
  "study-pivot": { title: "THE SESSION PROVIDES A PATH", nodes: [
    { title: "KALI", lines: ["Framework route", "Selects session 1"], color: blue },
    { title: "PIVOT HOST", lines: ["Existing session", "Internal reachability"] },
    { title: "INTERNAL HOST", lines: ["One known service", "Verify its response"], color: green }
  ], footer: ["Compatible modules use the framework route; external clients need SOCKS.", "Reachability is a path. A second host session is a separate result."] }
};

export function StudyDiagram({ kind, alt }: { kind: StudyDiagramKind; alt: string }) {
  if (kind === "study-handler") return <svg viewBox="0 0 760 490" className={styles.blueprintSvg} role="img" aria-label={alt} fontFamily="Arial, sans-serif">
    <rect width="760" height="490" rx="8" fill="#0b0e13" />
    <text x="380" y="38" textAnchor="middle" fontSize="21" fontWeight="700" fill="#f2f4f7">SAME HOSTS · DIFFERENT CONNECTION INITIATOR</text>
    <text x="380" y="79" textAnchor="middle" fontSize="18" fill={gold}>BIND TCP</text>
    <Box x={28} y={100} title="TESTER / KALI" lines={["Connects outbound"]} color={blue} />
    <Box x={524} y={100} title="TARGET / WINDOWS" lines={["Listens: inbound"]} />
    <Arrow from={[246, 160]} to={[514, 160]} label="initiates TCP" />
    <text x="380" y="256" textAnchor="middle" fontSize="18" fill={gold}>REVERSE TCP</text>
    <Box x={28} y={280} title="TESTER / KALI" lines={["Listens: inbound"]} color={blue} />
    <Box x={524} y={280} title="TARGET / WINDOWS" lines={["Connects outbound"]} />
    <Arrow from={[514, 340]} to={[246, 340]} label="initiates TCP" />
    <text x="380" y="432" textAnchor="middle" fontSize="17" fill="#e9edf3">ExitOnSession false: handler can receive another session.</text>
    <text x="380" y="461" textAnchor="middle" fontSize="17" fill="#a9b7c9">Background job ≠ established session ≠ permanent connection.</text>
  </svg>;
  const flow = flows[kind];
  return <svg viewBox="0 0 760 370" className={styles.blueprintSvg} role="img" aria-label={alt} fontFamily="Arial, sans-serif">
    <rect width="760" height="370" rx="8" fill="#0b0e13" />
    <text x="380" y="47" textAnchor="middle" fontSize="22" fontWeight="700" fill="#f2f4f7">{flow.title}</text>
    {flow.nodes.map((node, index) => <Box key={node.title} {...node} x={20 + index * 256} y={100} />)}
    {kind === "study-analysis" ? <Arrow from={[272, 156]} to={[232, 156]} /> : <Arrow from={[232, 156]} to={[272, 156]} />}
    <Arrow from={[488, 156]} to={[528, 156]} />
    <path d="M28 257 H732" stroke="#344152" />
    {flow.footer.map((line, index) => <text key={line} x="380" y={291 + index * 30} textAnchor="middle" fontSize="17" fill={index ? "#a9b7c9" : "#e9edf3"}>{line}</text>)}
  </svg>;
}
