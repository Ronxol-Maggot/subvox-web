import { getPostBySlug, getPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  const posts = getPosts("en");
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.lang !== "en") notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/en/blog" className="text-sm text-accent hover:underline">← Back to blog</Link>
      <div className="text-sm text-foreground/50 mt-6">{post.date}</div>
      <h1 className="text-4xl font-bold mt-2 mb-8">{post.title}</h1>
      <div className="prose prose-invert max-w-none whitespace-pre-wrap text-foreground/80 leading-relaxed">
        {post.content}
      </div>
    </div>
  );
}
