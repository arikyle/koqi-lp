import { Eyebrow, Reveal } from "./Reveal";
import { Phone } from "./Phone";

export type Shot = { src: string; alt: string };

export function FeatureRow({
  eyebrow,
  title,
  dim,
  body,
  points = [],
  shots,
  dark = false,
  flip = false,
  id,
}: {
  eyebrow: string;
  title: string;
  dim?: string;
  body: string;
  points?: [string, string][];
  shots: Shot[];
  dark?: boolean;
  flip?: boolean;
  id?: string;
}) {
  const muted = dark ? "text-white/60" : "text-ink/60";
  return (
    <section id={id} className={`relative px-6 py-24 md:py-32 ${dark ? "bg-[#0C0A09] text-white" : "bg-[#F5F5F4] text-ink"}`}>
      <div className={`mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Reveal>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <h2 className="headline mt-5 text-4xl md:text-[52px]">
            {title}
            {dim && (
              <>
                <br />
                <span className={dark ? "text-white/45" : "text-ink/40"}>{dim}</span>
              </>
            )}
          </h2>
          <p className={`mt-6 max-w-[480px] text-[17px] leading-relaxed ${muted}`}>{body}</p>
          {points.length > 0 && (
            <ul className={`mt-10 grid max-w-[520px] gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 ${dark ? "border-white/[0.08] bg-white/[0.08]" : "border-ink/[0.08] bg-ink/[0.08]"}`}>
              {points.map(([t, b]) => (
                <li key={t} className={`p-5 ${dark ? "bg-[#151311]" : "bg-white"}`}>
                  <p className="text-[15px] font-medium">{t}</p>
                  <p className={`mt-1 text-[13px] leading-relaxed ${dark ? "text-white/50" : "text-ink/55"}`}>{b}</p>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        <Reveal delay={0.1} className="flex items-end justify-center gap-5">
          {shots.map((s, i) => (
            <Phone
              key={s.src}
              src={s.src}
              alt={s.alt}
              className={
                shots.length === 1
                  ? "w-[280px]"
                  : i === 0
                    ? "w-[230px] sm:w-[250px]"
                    : "hidden w-[220px] translate-y-10 sm:block"
              }
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function CardGrid({
  eyebrow,
  title,
  dim,
  items,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  dim?: string;
  items: [string, string][];
  dark?: boolean;
}) {
  return (
    <section className={`px-6 py-24 md:py-32 ${dark ? "bg-[#0C0A09] text-white" : "bg-white text-ink"}`}>
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="max-w-[720px]">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <h2 className="headline mt-5 text-4xl md:text-[48px]">
            {title}
            {dim && <span className={dark ? "text-white/45" : "text-ink/40"}> {dim}</span>}
          </h2>
        </Reveal>
        <div
          className={`mt-14 grid gap-px overflow-hidden rounded-[22px] border sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} ${
            dark ? "border-white/[0.08] bg-white/[0.08]" : "border-ink/[0.08] bg-ink/[0.08]"
          }`}
        >
          {items.map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.04} className={`p-6 ${dark ? "bg-[#151311]" : "bg-white"}`}>
              <span className={`label ${dark ? "text-white/30" : "text-ink/35"}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-[17px] font-medium">{t}</h3>
              <p className={`mt-2 text-[14px] leading-relaxed ${dark ? "text-white/50" : "text-ink/55"}`}>{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
