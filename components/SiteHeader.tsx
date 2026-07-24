import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="topbar">
      <div className="container nav-inner">
        <Link href="/#top" className="brand">
          <span className="brand-mark">H</span>
          <span>Hanna Schaefer</span>
        </Link>

        <nav className="nav-links">
          <Link href="/#about">About</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#approach">Approach</Link>
          <Link href="/#skills">Skills</Link>

          <a
            className="nav-contact"
            href="mailto:hanna.j.schaefer@gmail.com"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}