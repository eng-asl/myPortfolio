import dynamic from "next/dynamic";
import styles from "./NoteLab.module.css";

const labs = {
  rms: dynamic(() => import("./RmsLab").then((file) => file.RmsLab))
};

export const LAB_SECTION = { id: "part-exercise", title: "Try it yourself" };

/** The exercise at the end of a note. It is always open. */
export function NoteLab({ lab }: { lab: keyof typeof labs }) {
  const Lab = labs[lab];
  return (
    <section id={LAB_SECTION.id} className={styles.exercise} aria-labelledby="exercise-heading">
      <h2 id="exercise-heading">{LAB_SECTION.title}</h2>
      <Lab />
    </section>
  );
}
