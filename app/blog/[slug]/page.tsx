import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostBySlug } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import PortableArticle from "@/components/PortableArticle";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const image = post.coverImage ? urlFor(post.coverImage)?.width(1400).url() : null;
  return <main className="container py-16 max-w-3xl">
    <a href="/#blog" className="accent text-sm">← Back to articles</a>
    <p className="eyebrow mt-10">{post.category || "Article"}</p>
    <h1 className="heading">{post.title}</h1>
    {post.excerpt && <p className="muted text-lg leading-8">{post.excerpt}</p>}
    {image && <img src={image} alt={post.title} className="w-full rounded-2xl mt-8" />}
    <PortableArticle value={post.body || []} />
  </main>;
}
