import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Coding, website, dan catatan belajar</p>
          <h1>blogmarkojan</h1>
          <p className="hero-text">
            Tempat Muhammad Fauzan menulis artikel web development dengan bahasa
            yang sederhana, rapi, dan mudah dipraktikkan.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/blog">
              Baca artikel
            </Link>
            <a className="button secondary" href="mailto:muhammadfauzan@example.com">
              Hubungi saya
            </a>
          </div>
          <div className="signal-row" aria-label="Topik blog">
            <span>Frontend</span>
            <span>Backend</span>
            <span>Project</span>
            <span>Deploy</span>
          </div>
        </div>
        <aside className="hero-console" aria-label="Ringkasan blog">
          <div className="console-header">
            <span>markojan.log</span>
            <strong>ready</strong>
          </div>
          <pre>{`const blog = {
  name: "blogmarkojan",
  author: "Muhammad Fauzan",
  focus: ["Frontend", "Backend", "AI", "Deploy"]
};`}</pre>
          <div className="console-stats">
            <div>
              <strong>{posts.length}</strong>
              <span>artikel</span>
            </div>
            <div>
              <strong>MDX</strong>
              <span>konten</span>
            </div>
            <div>
              <strong>Next</strong>
              <span>stack</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Artikel terbaru</p>
            <h2>Mulai dari dasar web development</h2>
          </div>
          <Link className="section-link" href="/blog">
            Lihat semua
          </Link>
        </div>
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
