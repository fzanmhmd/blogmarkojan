import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p>Artikel atau halaman yang kamu cari belum tersedia.</p>
        <Link className="button primary" href="/blog">
          Lihat artikel
        </Link>
      </section>
    </main>
  );
}
