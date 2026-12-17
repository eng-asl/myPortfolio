import { NoteRedirect, noteRedirectMetadata } from "@/components/notes/NoteRedirect";

const destination = "/notes/security/malware-lab/callback-execution/";
export const metadata = noteRedirectMetadata("Callback Execution & XOR", destination);

export default function RetiredNotePage() {
  return <NoteRedirect destination={destination} label="Callback Execution & XOR" />;
}
