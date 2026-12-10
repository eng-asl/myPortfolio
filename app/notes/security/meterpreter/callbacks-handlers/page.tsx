import { NoteRedirect, noteRedirectMetadata } from "@/components/notes/NoteRedirect";

const destination = "/notes/security/metasploit/framework/#part-handler";
export const metadata = noteRedirectMetadata("Handlers in the Metasploit Framework reference", destination);

export default function RetiredNotePage() {
  return <NoteRedirect destination={destination} label="Handlers in the Metasploit Framework reference" />;
}
