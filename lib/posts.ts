import fs from "node:fs";
import path from "node:path";

export type Post = {
  title: string;
  description: string;
  date: string;
  category: string;
  slug: string;
  author: string;
  content: string;
};

const postsDirectory = path.join(process.cwd(), "content", "posts");

function cleanValue(value: string) {
  return value.trim().replace(/^["']|["']$/g, "");
}

function parseFrontmatter(fileContent: string) {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(fileContent);

  if (!match) {
    throw new Error("Post file is missing frontmatter.");
  }

  const metadata = match[1].split("\n").reduce<Record<string, string>>((acc, line) => {
    const separatorIndex = line.indexOf(":");

    if (separatorIndex === -1) {
      return acc;
    }

    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1);
    acc[key] = cleanValue(value);
    return acc;
  }, {});

  return {
    metadata,
    content: match[2].trim()
  };
}

function readPost(filename: string): Post {
  const fullPath = path.join(postsDirectory, filename);
  const fileContent = fs.readFileSync(fullPath, "utf8");
  const { metadata, content } = parseFrontmatter(fileContent);
  const slug = metadata.slug || filename.replace(/\.mdx$/, "");

  return {
    title: metadata.title,
    description: metadata.description,
    date: metadata.date,
    category: metadata.category,
    slug,
    author: metadata.author,
    content
  };
}

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith(".mdx"))
    .map(readPost)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string) {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(date));
}
