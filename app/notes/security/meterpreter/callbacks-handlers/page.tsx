import Link from "next/link";

const destination = "/notes/security/metasploit/framework/#part-handler";

export const metadata = {
  title: "Handlers in the Metasploit Reference",
  alternates: { canonical: "/notes/security/metasploit/framework/" },
  robots: { index: false, follow: true }
};

export default function PreviousHandlersPage() {
  return (
    <main className="shell">
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <p>Handlers are now covered in <Link href={destination}>the Metasploit Framework reference</Link>.</p>
    </main>
  );
}
