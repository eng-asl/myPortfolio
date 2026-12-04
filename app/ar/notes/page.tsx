import { NotesLanding } from "@/components/notes/NotesLanding";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ملاحظات هندسية",
  description: "تصفّح خريطة الملاحظات الهندسية المنشورة وابحث في موضوعات لينكس والأمن السيبراني والمحاكاة الافتراضية.",
  pathname: "/ar/notes/",
  locale: "ar",
  translated: true
});

export default function ArabicNotesPage() {
  return <NotesLanding locale="ar" />;
}
