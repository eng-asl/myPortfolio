"use client";

import React, { useId, useState } from "react";
import styles from "./XorLab.module.css";

const toBits = (value: number) => value.toString(2).padStart(8, "0").split("");
const toHex = (value: number) => `0x${value.toString(16).toUpperCase().padStart(2, "0")}`;
const printable = (value: number) => (value >= 32 && value <= 126 ? String.fromCharCode(value) : "·");

function BitRow({ label, value, flipped, tone }: { label: string; value: number; flipped?: number; tone: "input" | "key" | "result" }) {
  const bits = toBits(value);
  return (
    <div className={styles.row} data-tone={tone}>
      <span className={styles.rowLabel}>{label}</span>
      <span className={styles.bits} aria-label={`${label}: ${bits.join("")}`}>
        {bits.map((bit, index) => {
          const changed = flipped !== undefined && ((flipped >> (7 - index)) & 1) === 1;
          return (
            <span key={index} className={styles.bit} data-changed={changed || undefined} aria-hidden="true">
              {bit}
            </span>
          );
        })}
      </span>
      <span className={styles.value}>
        {toHex(value)} <b>{printable(value)}</b>
      </span>
    </div>
  );
}

/** Interactive single-byte XOR: pick a character and a key, then apply the same key again to recover it. */
export function XorLab({ caption }: { caption?: string }) {
  const id = useId();
  const [input, setInput] = useState(0x41);
  const [key, setKey] = useState(0x05);
  const [secondPass, setSecondPass] = useState(false);
  const [bits, setBits] = useState([0, 1]);
  const source = secondPass ? input ^ key : input;
  const result = source ^ key;

  return (
    <figure className={styles.lab}>
      <div className={styles.gate} role="group" aria-label="Single-bit XOR gate">
        {bits.map((bit, index) => (
          <React.Fragment key={index}>
            {index === 1 && <span>XOR</span>}
            <button
              type="button"
              aria-label={`Toggle input ${index ? "B" : "A"}`}
              aria-pressed={Boolean(bit)}
              onClick={() => setBits(current => current.map((b, i) => i === index ? 1 - b : b))}
            >
              {index ? "B" : "A"} · {bit}
            </button>
          </React.Fragment>
        ))}
        <span>=</span>
        <output aria-label="Gate result">{bits[0] ^ bits[1]}</output>
      </div>
      <p className={styles.caption}>Toggle A or B above. The same rule applies to each pair of bits in the byte below.</p>
      <div className={styles.controls}>
        <label htmlFor={`${id}-char`}>
          Character
          <input
            id={`${id}-char`}
            className={styles.charInput}
            value={printable(input)}
            maxLength={1}
            onFocus={event => event.target.select()}
            onChange={(event) => {
              const code = event.target.value.charCodeAt(0);
              if (code >= 32 && code <= 126) {
                setInput(code);
                setSecondPass(false);
              }
            }}
          />
        </label>
        <label htmlFor={`${id}-key`}>
          Key <output>{toHex(key)}</output>
          <input
            id={`${id}-key`}
            type="range"
            min={0}
            max={255}
            value={key}
            onChange={(event) => { setKey(Number(event.target.value)); setSecondPass(false); }}
          />
        </label>
      </div>

      <div className={styles.grid}>
        <BitRow label="Input" value={source} tone="input" />
        <BitRow label="Key" value={key} tone="key" />
        <BitRow label="Result" value={result} flipped={key} tone="result" />
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => setSecondPass(value => !value)}
        >
          {secondPass ? "Back to first pass" : "Apply the same key again"}
        </button>
        <p aria-live="polite">
          {secondPass
            ? "The second pass recovers the original byte."
            : "Highlighted bits flip wherever the key has a 1."}
        </p>
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
