import type { Locale } from "./types";

const dictionaries = {
  en: {
    nav: { home: "Home", work: "Work", tools: "Tools", notes: "Notes", about: "About", contact: "Contact", more: "More" },
    actions: { viewProjects: "View projects", exploreTools: "Explore tools", sendBrief: "Send brief", email: "Email Ahmed" },
    language: { label: "العربية", unavailable: "This detailed page is currently available in English." },
    home: {
      role: "",
      roleSuffix: "EGYPT",
      capabilities: "PROTOTYPING · FIRMWARE · SYSTEM INTEGRATION",
      heroDesktopMain: "Break the problem ",
      heroDesktopAccent: "down.",
      heroMobileLine1: "Your hardware idea.",
      heroMobileLine2: "A prototype ready to test.",
      hookPrefix: "tools",
      hookSuffix: "for circuit calculations, firmware generation, and engineering workflows. Open a tool to try it.",
      openToolsIndex: "Open the tools index",
      evidenceEyebrow: "SELECTED EVIDENCE",
      evidenceHeading: "Selected engineering projects.",
      evidenceSub: "Explore the hardware, firmware, and integration work behind each project.",
      readProjectLog: "Read the complete project log",
      workbenchEyebrow: "WORKBENCH / LIVE",
      workbenchHeading: "Tools I made and use.",
      workbenchSub: "Type your values and get the answer. Free, and everything runs in your browser.",
      openWorkbench: "See all the tools",
      open: "OPEN",
      brainEyebrow: "FIELD NOTES",
      brainHeading: "Notes from what I study and build.",
      brainSub: "Walkthroughs, programming notes, electronics, Linux and networking.",
      minRead: "MIN READ",
      browseNotes: "Read all engineering notes",
      methodEyebrow: "HOW I WORK"
    }
  },
  ar: {
    nav: { home: "الرئيسية", work: "المشاريع", tools: "الأدوات", notes: "الملاحظات", about: "عني", contact: "تواصل", more: "المزيد" },
    actions: { viewProjects: "شوف المشاريع", exploreTools: "استكشف الأدوات", sendBrief: "ابعت تفاصيل المشروع", email: "راسل أحمد" },
    language: { label: "English", unavailable: "المحتوى التفصيلي متاح بالإنجليزية" },
    home: {
      role: "مهندس أنظمة مدمجة وبحث وتطوير",
      roleSuffix: "مصر",
      capabilities: "بناء نماذج · فيرموير · تكامل الأنظمة",
      heroDesktopMain: "فكّك المشكلة ",
      heroDesktopAccent: "وابني الحل.",
      heroMobileLine1: "فكرة الهاردوير بتاعتك.",
      heroMobileLine2: "بروتوتايب جاهز للتجربة.",
      hookPrefix: "أداة",
      hookSuffix: "لحسابات الدوائر وتوليد الفيرموير وخطوات العمل الهندسي. افتح أي أداة وجربها.",
      openToolsIndex: "افتح فهرس الأدوات",
      evidenceEyebrow: "أدلة مختارة",
      evidenceHeading: "مشروعات هندسية مختارة.",
      evidenceSub: "شوف الهاردوير والفيرموير وربط المكونات في كل مشروع.",
      readProjectLog: "شوف سجل المشاريع كامل",
      workbenchEyebrow: "ورشة العمل / شغالة دلوقتي",
      workbenchHeading: "أدوات عملتها وبستخدمها.",
      workbenchSub: "اكتب الأرقام وخد النتيجة. ببلاش، وكله شغال جوه المتصفح.",
      openWorkbench: "شوف كل الأدوات",
      open: "افتح",
      brainEyebrow: "ملاحظات ميدانية",
      brainHeading: "ملاحظات من اللي بذاكره وببنيه.",
      brainSub: "شروحات، ملاحظات برمجة، إلكترونيات، لينكس وشبكات.",
      minRead: "دقيقة قراءة",
      browseNotes: "تصفّح كل الملاحظات الهندسية",
      methodEyebrow: "بشتغل إزاي"
    }
  }
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
