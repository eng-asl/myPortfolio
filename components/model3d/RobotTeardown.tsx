"use client";

import { useState } from "react";
import { PublicImage } from "@/components/PublicImage";
import { ModelViewer } from "./ModelViewer";
import styles from "./RobotTeardown.module.css";

const loadRobot = () => import("./megasumo").then((module) => module.createMegasumo());

const labels = [
  { id: "power", text: "Battery packs" },
  { id: "switches", text: "Power switches" },
  { id: "relays", text: "Relay board" },
  { id: "controller", text: "Arduino Uno" },
  { id: "drive", text: "Wheels and motors" },
  { id: "sensors", text: "4 ultrasonics" },
  { id: "line", text: "4 line sensors" },
  { id: "wedge", text: "Metal wedge" }
];

export function RobotTeardown() {
  const [scrolled, setScrolled] = useState(0);
  const [manual, setManual] = useState<number | null>(null);

  return (
    <section className={styles.section} aria-labelledby="robot-teardown-title">
      <header>
        <h2 id="robot-teardown-title">Inside the robot</h2>
        <label>
          <span>Take it apart</span>
          <input type="range" min="0" max="1" step="0.01" value={manual ?? scrolled} onChange={(event) => setManual(Number(event.target.value))} />
        </label>
      </header>
      <div className={styles.view}>
        <ModelViewer
          load={loadRobot}
          labels={labels}
          open={manual}
          onScrollOpen={setScrolled}
          fallback={<PublicImage src="/media/optimized/project-megasumo.webp" alt="MegaSumo robot with a metal wedge, ultrasonic sensors and battery packs" sizesPreset="project-detail" />}
        />
      </div>
      <p>Drag to turn it. I rebuilt it in 3D from the robot photo, the bench video and the pins in the code. Sizes, and where the parts sit inside, are estimated.</p>
    </section>
  );
}
