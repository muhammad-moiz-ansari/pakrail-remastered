import Image from "next/image";
import Link from "next/link";
// Prototype: a plain header with no site navigation; only the booking workflow is built.
export default function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="rail-header prototype-header">
        <div className="rail-header-inner">
          <Link className="rail-brand" href="/" aria-label="Start a new search">
            <Image
              src="/logo.png"
              width={44}
              height={44}
              alt=""
              className="rail-logo"
              priority
            />
            <span aria-hidden="true">
              Pakistan Railways<small>BOOKING PROTOTYPE</small>
            </span>
          </Link>
        </div>
      </header>
    </>
  );
}
