"use client";

import { useEffect, useRef, useState } from "react";
import type { DoorLock } from "./doorLock";
import { ENTER, LockFirmware, type LockState } from "./lockFirmware";
import { ModelViewer } from "./ModelViewer";
import styles from "./LockDemo.module.css";

const KEYS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "-", ENTER, "0", "=", "+"];
const LABELS = [
  { id: "outside", text: "Outside" },
  { id: "door", text: "The door" },
  { id: "inside", text: "Inside" },
  { id: "bolt", text: "Bolt" }
];
// Plays once: set 1234, log in, open the door, close it.
const DEMO = [..."1234", ENTER, "", ..."1234", ENTER, "", "1", ENTER, "", "", "", "0", ENTER];
const FIRST: LockState = { lines: ["Set New Password", ""], doorOpen: false, alarm: false, message: "N" };

export function LockDemo() {
  const model = useRef<DoorLock | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const demo = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const [state, setState] = useState(FIRST);
  const [firmware] = useState(() => new LockFirmware((next) => {
    setState(next);
    model.current?.show(next);
  }));
  const press = (key: string) => {
    model.current?.press(key);
    firmware.press(key);
  };
  const userPress = useRef((key: string) => {
    clearInterval(demo.current);
    press(key);
  });
  const [load] = useState(() => () => import("./doorLock").then(async ({ createDoorLock }) => {
    const lock = await createDoorLock((key) => userPress.current(key));
    lock.show(firmware.state);
    model.current = lock;
    return lock;
  }));

  useEffect(() => {
    const frame = host.current;
    if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let step = -3;
      demo.current = setInterval(() => {
        if (step >= DEMO.length) return clearInterval(demo.current);
        const key = DEMO[step++];
        if (!key) return;
        model.current?.press(key);
        firmware.press(key);
      }, 520);
    }, { threshold: 0.5 });
    seen.observe(frame);
    return () => {
      seen.disconnect();
      clearInterval(demo.current);
      firmware.stop();
    };
  }, [firmware]);

  return (
    <section className={styles.section} aria-label="Working 3D model of the lock">
    <div ref={host} className={styles.demo}>
      <div className={styles.view}>
        <ModelViewer load={load} labels={LABELS} open={1} />
      </div>
      <div className={styles.panel}>
        <div className={styles.screen} role="status" aria-label="Lock screen">
          <span>{state.lines[0]}</span>
          <span>{state.lines[1] || "\u00a0"}</span>
        </div>
        <div className={styles.keys}>
          {KEYS.map((key) => (
            <button key={key} type="button" data-kind={key === ENTER ? "enter" : /\d/.test(key) ? "digit" : "sign"} onClick={() => userPress.current(key)}>
              {key === ENTER ? "ON/C" : key}
            </button>
          ))}
        </div>
        <p><b>Try it.</b> Type a password, then press ON/C. Get it wrong a few times and see what happens.</p>
        <p className={styles.wire}>On the wire: <code>{state.message}</code></p>
        <button type="button" className={styles.change} onClick={() => { clearInterval(demo.current); firmware.changePassword(); }}>Set a new password (after login)</button>
      </div>
    </div>
    <p>It runs the same steps as the code on GitHub. I laid the Proteus circuit out as two boards for this page. The door and the bolt are added so you can see the motor work. None of it was manufactured.</p>
    </section>
  );
}
