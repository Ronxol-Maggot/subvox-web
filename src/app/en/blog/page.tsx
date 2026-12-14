import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default function BlogPageEn() {
  const posts = getPosts("en");

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-foreground/60 mb-10">News, guides and SubVox updates.</p>

      <div className="space-y-6">
        {posts.length === 0 && <p className="text-foreground/50">No posts yet.</p>}
        {posts.map((post) => (
          <article key={post.slug} className="bg-card border border-border rounded-2xl p-6">
            <div className="text-sm text-foreground/50">{post.date}</div>
            <h2 className="text-2xl font-semibold mt-1">
              <Link href={`/en/blog/${post.slug}`} className="hover:text-accent">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-foreground/70">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
