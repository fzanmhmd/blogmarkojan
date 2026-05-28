import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/MarkdownContent";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel tidak ditemukan"
    };
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="article-shell">
      <article>
        <header className="article-header">
          <Link className="article-back" href="/blog">
            Kembali ke artikel
          </Link>
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.author}</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <p>{post.description}</p>
        </header>
        <MarkdownContent content={post.content} />
      </article>
    </main>
  );
}
