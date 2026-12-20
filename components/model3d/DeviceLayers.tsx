"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/types";
import { ModelViewer } from "./ModelViewer";
import styles from "./DeviceLayers.module.css";

const loadDevice = () => import("./aslDevice").then((module) => module.createAslDevice());

const layers = [
  {
    id: "web",
    href: "/work/embedded-iot/firewire-enterprise-ota/",
    en: { title: "Web and mobile app", text: "The same readings on the web page and on the phone: temperature, output and settings. Change something on one and you see it on the other.", link: "See a dashboard I built" },
    ar: { title: "الويب والموبايل", text: "نفس القراءات على صفحة الويب وعلى الموبايل: الحرارة والـ output والإعدادات. لو غيرت حاجة في واحد بتظهر في التاني.", link: "شوف dashboard عملتها" }
  },
  {
    id: "case",
    href: "/work/embedded-iot/wireless-rov-control/",
    en: { title: "Case", text: "I draw the case around the real board, so the screws and the ports land in the right place.", link: "See a mechanical design" },
    ar: { title: "العلبة", text: "برسم العلبة على مقاس البوردة نفسها، عشان المسامير والمخارج تيجي في مكانها.", link: "شوف تصميم ميكانيكي" }
  },
  {
    id: "firmware",
    href: "/work/embedded-iot/aqua-sync/",
    en: { title: "Firmware", text: "The code inside the chip. ESP32, ESP8266 and AVR. When something changes later, the update goes over Wi-Fi and the case stays closed.", link: "See an ESP32 project" },
    ar: { title: "الـ Firmware", text: "الكود اللي جوه الشريحة. ESP32 وESP8266 وAVR. ولو فيه تعديل بعدين، التحديث بيوصل بالـ Wi-Fi من غير ما تفتح العلبة.", link: "شوف مشروع ESP32" }
  },
  {
    id: "board",
    href: "/notes/electronics/",
    en: { title: "Circuit board", text: "I draw the schematic, route the board in KiCad, then power it up and test it. Two layers when that is enough, more when the design needs it.", link: "Read the electronics notes" },
    ar: { title: "البوردة", text: "برسم الدايرة، وبعمل الـ routing على KiCad، وبعدين بشغّل البوردة وأختبرها. طبقتين لو كفاية، وأكتر لو التصميم محتاج.", link: "اقرأ ملاحظات الإلكترونيات" }
  }
];

const copy = {
  en: { eyebrow: "What I build", heading: "One device. Every layer.", hint: "Press a number to see that part. Drag to turn it.", note: "I made this one for the page. The board is routed in KiCad, but it was never manufactured." },
  ar: { eyebrow: "بعمل إيه", heading: "جهاز واحد. كل الطبقات.", hint: "دوس على رقم تشوف الجزء ده، واسحب عشان تلف الجهاز.", note: "الجهاز ده معمول للصفحة. البوردة متوصلة على KiCad، بس متصنّعتش." }
};

const marks = layers.map(({ id }, index) => ({ id, text: String(index + 1) }));

export function DeviceLayers({ locale }: { locale: Locale }) {
  const language = locale === "ar" ? "ar" : "en";
  const text = copy[language];
  const [active, setActive] = useState<string | null>(null);
  const toggle = (id: string) => setActive((current) => (current === id ? null : id));

  return (
    <section className={`home-section shell ${styles.section}`} aria-labelledby="device-layers-title">
      <div className={styles.copy}>
        <p className="eyebrow">{text.eyebrow}</p>
        <h2 id="device-layers-title">{text.heading}</h2>
        <ol className={styles.list}>
          {layers.map((layer, index) => {
            const isOpen = active === layer.id;
            const content = layer[language];
            return (
              <li key={layer.id} data-open={isOpen || undefined}>
                <button type="button" aria-expanded={isOpen} aria-controls={`layer-${layer.id}`} onClick={() => toggle(layer.id)}>
                  <span>{index + 1}</span>{content.title}
                </button>
                <div id={`layer-${layer.id}`} hidden={!isOpen}>
                  <p>{content.text}</p>
                  <Link className="text-link" href={layer.href}>{content.link}</Link>
                </div>
              </li>
            );
          })}
        </ol>
        <small>{text.hint} {text.note}</small>
      </div>
      <div className={styles.view}>
        <ModelViewer load={loadDevice} labels={marks} focus={active} open={active ? 1 : null} onLabel={toggle} />
      </div>
    </section>
  );
}
