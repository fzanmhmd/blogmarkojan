import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/posts";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <div>
        <div className="post-topline">
          <span>{post.category}</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.description}</p>
      </div>
      <div className="post-meta">
        <span>{post.author}</span>
        <span>{post.slug}</span>
      </div>
      <Link className="read-more" href={`/blog/${post.slug}`}>
        Baca artikel
      </Link>
    </article>
  );
}
