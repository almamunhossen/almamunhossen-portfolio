import type { ReactNode } from "react";
import Link from "next/link";

type SubpageShellProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export default function SubpageShell({ eyebrow, title, intro, children }: SubpageShellProps) {
  return (
    <main>
      <header className="subpage-header">
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label="Al Mamun Hossen home">
            <span>AMH</span><b>.</b>
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/al-mamun-hossen-sumon-graphic-designer">About</Link>
            <Link href="/#services">Services</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/#blog">Blog</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <Link className="header-contact" href="/#contact">Let&apos;s talk <span>↗</span></Link>
        </div>
      </header>

      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>

      {children}

      <footer>
        <div className="container footer-inner">
          <Link href="/" className="logo"><span>AMH</span><b>.</b></Link>
          <p>Copyright © 2010-{new Date().getFullYear()} Al Mamun Hossen</p>
          <Link href="/">Back home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
