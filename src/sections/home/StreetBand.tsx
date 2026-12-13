import { Reveal } from "./Reveal";

export function StreetBand() {
  return (
    <section className="relative overflow-hidden bg-[#0C0A09] text-white">
      <img
        src="/media/property-exterior.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#0C0A09]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F5F4]/0 via-transparent to-[#0C0A09]" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-[1200px] items-end px-6 pb-20 pt-40">
        <Reveal className="max-w-[760px]">
          <p className="label text-white/60">Every street you know</p>
          <p className="headline mt-5 text-4xl md:text-[64px]">
            Every home on it has a story.
            <span className="text-white/55"> Koqi reads them every morning.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
