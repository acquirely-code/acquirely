// app/blog/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-chrome/SiteHeader";
import SiteFooter from "@/components/site-chrome/SiteFooter";
import BlogContent, { stripInline } from "@/components/BlogContent";
import { getAllPosts, getPostBySlug } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";
import "../blog.css";

interface Props {
  params: Promise<{ slug: string }> | { slug: string };
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Blog | Acquirely" };
  const title = post.metaTitle ?? `${post.title} | Acquirely`;
  const description = post.metaDescription ?? post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    ...(post.image && {
      openGraph: {
        type: "article",
        title,
        description,
        url: `/blog/${post.slug}`,
        publishedTime: post.date,
        authors: [post.author],
        images: [
          {
            url: post.image.src,
            width: post.image.width,
            height: post.image.height,
            alt: post.image.alt,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        images: [post.image.src],
      },
    }),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return notFound();

  const faqs = post.content.flatMap((b) => (typeof b !== "string" && b.type === "faq" ? b.items : []));
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.metaDescription ?? post.excerpt,
      datePublished: post.date,
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      ...(post.image && { image: `${SITE_URL}${post.image.src}` }),
      author: {
        "@type": post.authorRole ? "Person" : "Organization",
        name: post.author,
        ...(post.authorRole && { jobTitle: post.authorRole }),
        ...(post.authorUrl && { url: post.authorUrl }),
      },
      publisher: { "@type": "Organization", name: "Acquirely", url: SITE_URL },
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: stripInline(f.a) },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
    <SiteHeader themed />
    <main className="blog min-h-screen bg-[var(--b-post)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Space for the sticky SiteHeader */}
      <div className="h-[80px]" aria-hidden="true" />

      <article className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
        <span className="text-[13px] font-medium text-[var(--b-accent)]">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.author}
        </span>

        <h1 className="font-Montserrat mt-3 text-[32px] font-bold leading-tight text-[var(--b-ink)] md:text-[42px]">
          {post.title}
        </h1>

        {post.image && (
          <figure className="mt-8">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              title={post.image.title}
              width={post.image.width}
              height={post.image.height}
              sizes="(min-width: 800px) 720px, 100vw"
              priority
              className="h-auto w-full rounded-[12px] border border-[var(--b-line)]"
            />
            <figcaption className="mt-3 text-[14px] leading-[20px] text-[var(--b-muted)]">
              {post.image.description}
            </figcaption>
          </figure>
        )}

        <BlogContent content={post.content} />

        {post.authorRole && (
          <div className={`mt-14 flex gap-4 rounded-[12px] border border-[var(--b-line)] bg-[var(--b-soft)] p-5 ${post.authorBio ? "items-start" : "items-center"}`}>
            {post.authorImage && (
              <Image
                src={post.authorImage}
                alt={post.author}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-[13px] font-medium uppercase tracking-wide text-[var(--b-muted)]">Written by</p>
              <p className="text-[18px] font-bold text-[var(--b-ink)]">{post.author}</p>
              <p className="text-[15px] text-[var(--b-muted)]">
                {post.authorRole}
                {post.authorUrl && (
                  <>
                    {" · "}
                    <a href={post.authorUrl} target="_blank" rel="noopener" className="font-medium text-[var(--b-accent)] hover:underline">
                      LinkedIn
                    </a>
                  </>
                )}
              </p>
              {post.authorBio && (
                <p className="mt-2 text-[15px] leading-[23px] text-[var(--b-text)]">{post.authorBio}</p>
              )}
            </div>
          </div>
        )}

        <aside className="mt-16 border-t border-[var(--b-line)] pt-10">
          <h2 className="font-Montserrat text-[22px] font-bold text-[var(--b-ink)]">Keep reading</h2>
          <ul className="mt-5 space-y-3 text-[16px]">
            {getAllPosts()
              .filter((p) => p.slug !== post.slug)
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="font-medium text-[var(--b-accent)] hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/ecommerce" className="font-medium text-[var(--b-accent)] hover:underline">
                How we run Meta Ads for D2C and ecommerce brands
              </Link>
            </li>
            <li>
              <Link href="/ecommerce-calculator" className="font-medium text-[var(--b-accent)] hover:underline">
                Free ecommerce profit and break-even ROAS calculator
              </Link>
            </li>
          </ul>
        </aside>
      </article>

      <SiteFooter themed />
    </main>
    </>
  );
}
