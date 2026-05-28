import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "blogmarkojan",
    template: "%s | blogmarkojan"
  },
  description: "Blog Muhammad Fauzan tentang coding, project website, dan web development."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <nav className="nav-shell" aria-label="Navigasi utama">
            <Link className="brand" href="/">
              <span className="brand-mark">bm</span>
              <span className="brand-copy">
                <strong>blogmarkojan</strong>
                <small>coding notes</small>
              </span>
            </Link>
            <div className="nav-dock">
              <Link href="/">Home</Link>
              <Link href="/blog">Artikel</Link>
              <a href="mailto:muhammadfauzan@example.com">Kontak</a>
            </div>
            <Link className="nav-action" href="/blog">
              Mulai baca
            </Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>blogmarkojan - catatan coding dan teknologi oleh Muhammad Fauzan.</p>
        </footer>
      </body>
    </html>
  );
}
