import { NoteRedirect, noteRedirectMetadata } from "@/components/notes/NoteRedirect";

const destination = "/notes/security/metasploit/framework/#part-meterpreter";
export const metadata = noteRedirectMetadata("Meterpreter in the Metasploit Framework reference", destination);

export default function RetiredNotePage() {
  return <NoteRedirect destination={destination} label="Meterpreter in the Metasploit Framework reference" />;
}
