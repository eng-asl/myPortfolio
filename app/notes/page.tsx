import { NotesLanding } from "@/components/notes/NotesLanding";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Engineering Notes",
  description:
    "Read Ahmed Asl's notes on Linux, cybersecurity, malware analysis, embedded systems, electronics, virtualization, and machine learning.",
  pathname: "/notes/"
});

export default function WritingPage() {
  return <NotesLanding locale="en" />;
}
