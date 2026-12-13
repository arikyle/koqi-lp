import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { blogPostSchema, breadcrumbSchema } from "@/lib/schema";
import { SiteFooter } from "@/sections/home/Closing";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `https://koqi.ai/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://koqi.ai/blog/${post.slug}`,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
      authors: ["Koqi"],
      tags: post.tags,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="mb-4 mt-14 text-[28px] font-semibold tracking-[-0.025em] text-ink first:mt-0"
        >
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          className="mb-3 mt-10 text-[22px] font-semibold tracking-[-0.02em] text-ink"
        >
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("- **")) {
      elements.push(
        <li key={i} className="mb-2 text-base leading-relaxed text-ink/70">
          <span
            dangerouslySetInnerHTML={{
              __html: line
                .slice(2)
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-ink">$1</strong>')
                .replace(/\*(.*?)\*/g, "<em>$1</em>"),
            }}
          />
        </li>
      );
    } else if (line.startsWith("| ") && lines[i + 1]?.startsWith("|---")) {
      const headerCells = line.split("|").filter(Boolean).map((c) => c.trim());
      const rows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && lines[j].startsWith("| ")) {
        rows.push(lines[j].split("|").filter(Boolean).map((c) => c.trim()));
        j++;
      }
      elements.push(
        <div key={i} className="my-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                {headerCells.map((cell, ci) => (
                  <th
                    key={ci}
                    className="py-2 pr-4 text-left font-medium text-ink"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-b border-stone-100">
                  {row.map((cell, ci) => (
                    <td key={ci} className="py-2 pr-4 text-ink/70">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i = j;
      continue;
    } else if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ") || line.startsWith("5. ")) {
      elements.push(
        <li
          key={i}
          className="mb-2 text-base leading-relaxed text-ink/70"
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/^\d+\.\s+/, "")
              .replace(/\*\*(.*?)\*\*/g, '<strong class="text-ink">$1</strong>')
              .replace(/\*(.*?)\*/g, "<em>$1</em>"),
          }}
        />
      );
    } else if (line.trim() === "") {
      // skip
    } else {
      elements.push(
        <p
          key={i}
          className="mb-4 text-base leading-relaxed text-ink/70"
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/\*\*(.*?)\*\*/g, '<strong class="text-ink">$1</strong>')
              .replace(/\*(.*?)\*/g, "<em>$1</em>"),
          }}
        />
      );
    }

    i++;
  }

  return elements;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <Nav />
      <main id="main">
        <header className="relative overflow-hidden bg-[#0C0A09] px-6 pb-16 pt-36 text-white md:pt-44">
          <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
          <div className="relative mx-auto max-w-3xl">
            <Link href="/blog" className="label text-white/50 transition-colors hover:text-white">
              &larr; All posts
            </Link>
            <p className="label mt-8 text-white/45">
              {post.category} ·{" "}
              <time dateTime={post.datePublished}>
                {new Date(post.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>{" "}
              · {post.readingTime}
            </p>
            <h1 className="headline mt-5 text-[34px] md:text-[52px]">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/60">{post.description}</p>
          </div>
        </header>

        <article className="bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl [&_p]:text-[17px] [&_p]:leading-[1.75] [&_li]:text-[17px]">
            {renderMarkdown(post.content)}

            <div className="mt-16 rounded-[22px] bg-[#0C0A09] p-8 text-white md:p-10">
              <p className="label text-white/45">Koqi</p>
              <p className="headline mt-3 text-2xl md:text-3xl">Find the sellers already in your contacts.</p>
              <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-white/60">
                Every morning, three homeowners worth calling, with the reason and an opener. Free during beta.
              </p>
              <a
                href="https://apps.apple.com/app/koqi/id6761737958"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
              >
                Download for iPhone
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="label rounded-full border border-ink/10 px-3 py-1 text-[10px] text-ink/45">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="bg-[#F5F5F4] px-6 py-16 md:py-20">
            <div className="mx-auto max-w-[1200px]">
              <p className="label text-ink/45">More from Koqi</p>
              <div className="mt-6 grid gap-px overflow-hidden rounded-[22px] border border-ink/[0.08] bg-ink/[0.08] md:grid-cols-3">
                {relatedPosts.map((related) => (
                  <article key={related.slug} className="relative bg-white p-7">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.01em]">
                      <Link href={`/blog/${related.slug}`} className="after:absolute after:inset-0 hover:text-[#0369A1]">
                        {related.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink/55">{related.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            blogPostSchema({
              title: post.title,
              description: post.description,
              slug: post.slug,
              datePublished: post.datePublished,
              dateModified: post.dateModified,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "https://koqi.ai" },
              { name: "Blog", url: "https://koqi.ai/blog" },
              { name: post.title, url: `https://koqi.ai/blog/${post.slug}` },
            ])
          ),
        }}
      />
    </>
  );
}
