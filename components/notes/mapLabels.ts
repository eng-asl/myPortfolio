import type { Locale } from "@/lib/i18n/types";

const arabicFolders: Record<string, string> = {
  All: "الكل",
  Cybersecurity: "الأمن السيبراني",
  Electronics: "الإلكترونيات",
  Virtualization: "المحاكاة الافتراضية",
  "Wireless Security": "\u0623\u0645\u0646 \u0627\u0644\u0634\u0628\u0643\u0627\u062a \u0627\u0644\u0644\u0627\u0633\u0644\u0643\u064a\u0629",
  Footprinting: "جمع المعلومات",
  "Vulnerability Management": "إدارة الثغرات",
  "Post-Exploitation": "ما بعد الاستغلال"
};

export function folderLabel(name: string, locale: Locale) {
  return locale === "ar" ? arabicFolders[name] ?? name : name;
}

export const mapLabels = {
  en: {
    name: "Notes file map", root: "Notes", folders: "Scrollable note folders", direction: "Direction",
    ltr: "Left to right", rtl: "Right to left", top: "Top down", collapse: "Collapse folders",
    grid: "Grid", zoomOut: "Zoom out", zoomIn: "Zoom in", fit: "Fit",
    searchLabel: "Search published engineering articles", search: "Search",
    placeholder: "Search by topic, tool, or command", filters: "Filter articles by category",
    emptyFolder: "No matching notes in this folder. Try another search.",
    empty: "Change the search term or choose another category."
  },
  ar: {
    name: "خريطة ملفات الملاحظات", root: "الملاحظات", folders: "مجلدات الملاحظات القابلة للتمرير", direction: "الاتجاه",
    ltr: "من اليسار إلى اليمين", rtl: "من اليمين إلى اليسار", top: "من أعلى إلى أسفل", collapse: "طيّ المجلدات",
    grid: "الشبكة", zoomOut: "تصغير", zoomIn: "تكبير", fit: "احتواء الخريطة",
    searchLabel: "ابحث في الملاحظات الهندسية المنشورة", search: "بحث",
    placeholder: "ابحث عن موضوع أو أداة أو أمر", filters: "تصفية المقالات حسب الفئة",
    emptyFolder: "لا توجد ملاحظات مطابقة في هذا المجلد. جرّب كلمة بحث أخرى.",
    empty: "جرّب كلمة بحث أخرى أو اختر فئة مختلفة."
  }
};
