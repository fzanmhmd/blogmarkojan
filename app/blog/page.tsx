import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Artikel",
  description: "Kumpulan artikel blogmarkojan tentang coding dan project website."
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Semua artikel</p>
        <h1>Artikel blogmarkojan</h1>
        <p>
          Catatan belajar web development, frontend, backend, project website,
          dan deployment.
        </p>
        <div className="topic-filter" aria-label="Kategori artikel">
          <span>Coding</span>
          <span>Project Website</span>
          <span>Technology</span>
          <span>Deploy</span>
        </div>
      </section>
      <section className="post-grid">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </main>
  );
}
