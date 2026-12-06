import Link from "next/link";

const destination = "/notes/security/metasploit/framework/#part-meterpreter";
export const metadata = {
  title: "Meterpreter in the Metasploit Framework Reference",
  alternates: { canonical: "/notes/security/metasploit/framework/" },
  robots: { index: false, follow: true }
};

export default function MeterpreterReferenceRedirect() {
  return <main className="shell">
    <meta httpEquiv="refresh" content={`0;url=${destination}`} />
    <p>Continue to the <Link href={destination}>Meterpreter section of the Metasploit Framework reference</Link>.</p>
  </main>;
}
