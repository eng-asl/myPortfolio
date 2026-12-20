"use client";

import Link from "next/link";
import { useCallback, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ResistorView } from "@/components/tools/ResistorView";
import { DIGIT_COLORS } from "@/lib/resistorColors";
import { isStandardValue } from "@/lib/standardResistors";
import styles from "./NotFoundView.module.css";

const COLORS = DIGIT_COLORS.map(({ hex }) => hex);
const [BLACK, BROWN] = COLORS;

const TEXT = {
  en: {
    title: "This page could not be found.",
    missing: "Yellow, black, yellow reads 4 0 4. But 404 Ω is not in the standard resistor lists (E24, E96, E192), so you will not find this one either.",
    task: "Change the bands until you reach a value that really exists. Or just spin it, any way you like.",
    still: (value: number) => `${value} Ω is not a standard value. Try another band.`,
    found: (value: number) => `Found it. ${value} Ω is a real standard value. The page is still missing, sorry.`,
    digit: (place: number, digit: number) => `Band ${place}, digit ${digit}. Change it`,
    links: [["/", "Home"], ["/work/", "Work"], ["/contact/", "Contact"]]
  },
  ar: {
    title: "الصفحة دي مش موجودة.",
    missing: "أصفر، أسود، أصفر يعني 4 0 4. بس 404 أوم مش من قيم المقاومات القياسية (E24 و E96 و E192)، فمش هتلاقيها هي كمان.",
    task: "غيّر ألوان الحلقات لحد ما توصل لقيمة موجودة فعلًا. أو لفّها في أي اتجاه وخلاص.",
    still: (value: number) => `${value} أوم مش قيمة قياسية. جرّب حلقة تانية.`,
    found: (value: number) => `لقيتها. ${value} أوم قيمة قياسية موجودة فعلًا. الصفحة لسه مش موجودة، معلش.`,
    digit: (place: number, digit: number) => `الحلقة ${place}، الرقم ${digit}. غيّره`,
    links: [["/ar/", "الرئيسية"], ["/ar/work/", "الأعمال"], ["/ar/contact/", "تواصل"]]
  }
};

const never = () => () => {};
// One 404.html serves the whole site, so the language comes from the address.
const isArabic = () => location.pathname.startsWith("/ar/");

export function NotFoundView() {
  const arabic = useSyncExternalStore(never, isArabic, () => false);
  const text = TEXT[arabic ? "ar" : "en"];
  const [digits, setDigits] = useState([4, 0, 4]);
  const value = Number(digits.join(""));

  const turn = useCallback((index: number) => {
    if (index > 2) return;
    // A value never starts with zero
    setDigits((now) => now.map((digit, i) => (i === index ? (digit + 1) % 10 || (index === 0 ? 1 : 0) : digit)));
  }, []);

  const found = isStandardValue(value);
  return (
    <section className={`shell ${styles.page}`} lang={arabic ? "ar" : "en"} dir={arabic ? "rtl" : "ltr"}>
      <div className={styles.digits} dir="ltr">
        {digits.map((digit, index) => (
          <button key={index} type="button" style={{ "--band": COLORS[digit] } as CSSProperties} aria-label={text.digit(index + 1, digit)} onClick={() => turn(index)}>{digit}</button>
        ))}
        <span>Ω</span>
      </div>
      <div className={styles.model}>
        <ResistorView bands={[...digits.map((digit) => COLORS[digit]), BLACK, BROWN]} onBand={turn} free />
      </div>
      <h1>{text.title}</h1>
      <p aria-live="polite" data-found={found || undefined}>{found ? text.found(value) : value === 404 ? text.missing : text.still(value)}</p>
      {!found && <p>{text.task}</p>}
      <nav aria-label={arabic ? "روابط" : "Ways back"}>
        {text.links.map(([href, label], index) => <Link key={href} className={index ? "button" : "button primary"} href={href}>{label}</Link>)}
      </nav>
    </section>
  );
}
