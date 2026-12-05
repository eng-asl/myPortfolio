import Link from "next/link";

const destination = "/notes/security/meterpreter/basics/#part-handler";

export const metadata = {
  title: "Handlers in Meterpreter Basics",
  alternates: { canonical: "/notes/security/meterpreter/basics/" },
  robots: { index: false, follow: true }
};

export default function PreviousHandlersPage() {
  return (
    <main className="shell">
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <p>Handlers are now covered in <Link href={destination}>Meterpreter Basics</Link>.</p>
    </main>
  );
}
