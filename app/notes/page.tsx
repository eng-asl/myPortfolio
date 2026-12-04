import { NotesLanding } from "@/components/notes/NotesLanding";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Engineering Tutorials and Linux Walkthroughs",
  description:
    "Read Ahmed Asl's tutorials on Linux, cybersecurity, embedded systems, Python, Git, Dart, Flutter, IoT, and machine learning.",
  pathname: "/notes/"
});

export default function WritingPage() {
  return <NotesLanding locale="en" />;
}
