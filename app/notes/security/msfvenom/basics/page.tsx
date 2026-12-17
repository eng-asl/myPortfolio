import { NoteRedirect, noteRedirectMetadata } from "@/components/notes/NoteRedirect";

const destination = "/notes/security/malware-lab/msfvenom/";
export const metadata = noteRedirectMetadata("MSFVenom: Payloads, Formats & Encoding", destination);

export default function RetiredNotePage() {
  return <NoteRedirect destination={destination} label="MSFVenom: Payloads, Formats & Encoding" />;
}
