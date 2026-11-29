import Link from "next/link";
// Prototype: one line only. The disclaimer stays (see D6 impact analysis).
export default function SiteFooter() {
  return (
    <footer className="prototype-footer">
      <p>
        Student prototype (CS3014 HCI, Team Designify). Not affiliated with
        Pakistan Railways. Use fictional details.
      </p>
      {/* Prototype testing: edge-case scenarios for demos and usability tests. */}
      <Link href="/demo">Demo guide</Link>
    </footer>
  );
}
