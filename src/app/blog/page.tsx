import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { getAllPosts, getAllCategories } from "@/lib/blog";
import { SiteFooter } from "@/sections/home/Closing";

export const metadata: Metadata = {
  title: "Blog | Working smarter as a real estate agent",
  description:
    "Practical writing for real estate agents on pricing, listing appointments, follow-up, prospecting and using AI well.",
  alternates: {
    canonical: "https://koqi.ai/blog",
  },
  openGraph: {
    title: "Koqi Blog | Working smarter as a real estate agent",
    description:
      "Practical writing for agents on pricing, follow-up, prospecting and using AI well.",
    url: "https://koqi.ai/blog",
    type: "website",
    images: ["/opengraph-image"],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  const [featured, ...rest] = posts;
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <>
      <Nav />
      <main id="main">
        <section className="relative overflow-hidden bg-[#0C0A09] px-6 pb-20 pt-36 text-white md:pt-44">
          <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
          <div className="relative mx-auto max-w-[1200px]">
            <p className="label flex items-center gap-2 text-white/55">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              The Koqi blog
            </p>
            <h1 className="headline mt-6 max-w-[820px] text-[42px] sm:text-6xl">
              Notes from the field.
              <br />
              <span className="text-white/50">For agents who list.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-white/60">
              Practical writing on pricing, listing appointments, follow-up, prospecting and using AI well.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span key={cat} className="label rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/60">
                  {cat}
                </span>
              ))}
            </div>
            {featured && (
              <Link
                href={`/blog/${featured.slug}`}
                className="panel group mt-14 block rounded-[22px] p-8 transition-colors hover:bg-white/[0.06] md:p-10"
              >
                <p className="label text-white/45">
                  Latest · {fmt(featured.datePublished)} · {featured.readingTime}
                </p>
                <h2 className="headline mt-4 max-w-[760px] text-3xl md:text-[40px]">{featured.title}</h2>
                <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-white/60">{featured.description}</p>
                <span className="mt-6 inline-block text-[15px] font-medium text-[#38BDF8]">Read the post →</span>
              </Link>
            )}
          </div>
        </section>

        <section className="bg-[#F5F5F4] px-6 py-20 text-ink md:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-px overflow-hidden rounded-[22px] border border-ink/[0.08] bg-ink/[0.08] md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article key={post.slug} className="relative flex flex-col bg-white p-7 transition-colors hover:bg-[#FAFAF9]">
                <p className="label text-[10px] text-ink/45">
                  {post.category} · {fmt(post.datePublished)}
                </p>
                <h2 className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.01em]">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-[#0369A1]">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-ink/55">{post.description}</p>
                <p className="label mt-auto pt-6 text-[10px] text-ink/35">{post.readingTime}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
