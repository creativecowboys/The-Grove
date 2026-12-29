import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarHeart, MapPin, UsersRound, Gift, Clock } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import SpringInquiry from "@/components/SpringInquiry";
import SpringPixel from "@/components/SpringPixel";

export const metadata: Metadata = {
  ...pageMetadata({title: "Spring 2027 Wedding Offer | The Grove at DeFoor Farm", description: "Tour our beautiful West Georgia wedding venue and ask about our exclusive spring 2027 wedding offer for new bookings.", path: "/spring-wedding"}),
  robots: { index: false, follow: true },
};

const images = [
  { src: "/images/grove/willow-aerial-bride.jpg", alt: "A bride approaches a lakeside ceremony at The Grove", label: "The Willow", detail: "A lakeside ceremony" },
  { src: "/images/grove/chapel-ceremony-wide.jpg", alt: "A wedding ceremony in the open-air chapel", label: "The Chapel", detail: "An intimate covered ceremony" },
  { src: "/images/grove/barn-reception-pampas.jpg", alt: "Elegant reception tables in the barn", label: "The Barn", detail: "Celebrate with up to 200 guests" },
];

export default function SpringWeddingPage() {
  const pixelId = process.env.NEXT_PUBLIC_GROVE_META_PIXEL_ID || "";
  return (
    <div className="bg-[#f8f5f0] text-[#403c34]">
      <header className="border-b border-bark/10 bg-cream">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-5 py-4 gap-4">
          <Link href="/" aria-label="The Grove home">
            <Image src="/images/logo-dark.webp" alt="The Grove at DeFoor Farm" width={224} height={44} className="w-40 sm:w-52 h-auto" />
          </Link>
          <a href="#inquire" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#795f3d] hover:bg-[#604a30] text-white px-3 sm:px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#795f3d]">Private tour <ArrowRight size={16} aria-hidden /></a>
        </div>
      </header>
      <section className="max-w-6xl mx-auto px-5 pt-8 pb-12 md:pt-14 md:pb-16 grid md:grid-cols-[1.05fr_0.95fr] gap-7 md:gap-14 items-center">
        <div className="order-1 md:order-none">
          <p className="text-[#80623b] text-xs tracking-[.24em] uppercase font-bold flex items-center gap-2"><span className="h-px w-7 bg-gold" /> Temple, Georgia · Spring 2027</p>
          <h1 className="mt-5 font-serif text-[3rem] leading-[0.95] sm:text-[4.6rem] lg:text-[5.3rem] text-[#413b32]">Your forever <em className="block text-[#8b6d45]">starts here.</em></h1>
          <p className="mt-6 max-w-lg text-base md:text-lg leading-relaxed text-bark">Imagine saying &ldquo;I do&rdquo; beside the lake, beneath the trees, or in our open-air chapel. Book a spring 2027 wedding and choose a little extra to make your day your own.</p>
          <a href="#inquire" className="mt-6 inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 bg-[#795f3d] hover:bg-[#604a30] text-white px-7 py-4 text-sm font-bold tracking-[.12em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#795f3d]">Schedule a private tour <ArrowRight className="w-5 h-5" aria-hidden /></a>
          <p className="mt-2 text-sm text-bark/80">See the venue in person and check your date. No commitment required.</p>
          <div className="mt-7 border-y border-gold/45 py-5 grid sm:grid-cols-2 gap-4">
            <div className="flex gap-3"><Gift className="w-6 h-6 text-gold-dark shrink-0 mt-1" /><div><p className="font-serif text-[1.8rem] leading-none font-semibold">$400 credit</p><p className="text-sm mt-1">Toward a preferred vendor</p></div></div>
            <div className="flex gap-3"><Clock className="w-6 h-6 text-gold-dark shrink-0 mt-1" /><div><p className="font-serif text-[1.8rem] leading-none font-semibold">4 extra hours</p><p className="text-sm mt-1">Of Friday rental time for decorating</p></div></div>
          </div>
          <p className="mt-3 text-sm text-bark/80">Choose one offer. Only a couple of spring dates remain. New bookings only; offer valid through January 2027, subject to availability.</p>
        </div>
        <div className="relative aspect-[4/3] md:aspect-[4/5] overflow-hidden shadow-lg order-2 md:order-none">
          <Image src="/images/grove/wedding-couple-sunset.jpg" alt="A couple embraces in the golden fields at The Grove" fill preload sizes="(max-width: 767px) 100vw, 45vw" className="object-cover object-[center_60%]" />
          <span className="absolute left-4 bottom-4 bg-cream/95 py-2 px-4 text-[10px] tracking-[.17em] font-bold uppercase">The Grove at DeFoor Farm</span>
        </div>
      </section>
      <div className="bg-[#403b33] text-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-3 text-center divide-x divide-cream/15 px-3 py-6 sm:py-8">
          <div><CalendarHeart className="w-5 h-5 mx-auto mb-1 text-gold-light" aria-hidden /><p className="font-serif text-xl sm:text-3xl">4</p><p className="text-[10px] sm:text-xs uppercase tracking-wider text-cream/80">Ceremony sites</p></div>
          <div><UsersRound className="w-5 h-5 mx-auto mb-1 text-gold-light" aria-hidden /><p className="font-serif text-xl sm:text-3xl">200</p><p className="text-[10px] sm:text-xs uppercase tracking-wider text-cream/80">Guests</p></div>
          <div><MapPin className="w-5 h-5 mx-auto mb-1 text-gold-light" aria-hidden /><p className="font-serif text-xl sm:text-3xl">6 acres</p><p className="text-[10px] sm:text-xs uppercase tracking-wider text-cream/80">Scenic lake</p></div>
        </div>
      </div>
      <section className="max-w-6xl mx-auto px-5 pt-14 pb-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div><p className="text-gold-dark text-xs uppercase tracking-[.2em] font-bold">An unforgettable setting</p><h2 className="font-serif text-4xl sm:text-5xl mt-2">Find the place that feels like <em>you.</em></h2></div>
          <p className="text-bark/85 max-w-sm leading-relaxed">A family-owned venue with four ceremony sites, a 7,200-square-foot reception barn, a bridal suite and a groom&apos;s lodge. All in one place.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {images.map((item) => <figure key={item.src} className="group"><div className="relative aspect-[5/4] overflow-hidden"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 639px) 100vw, 33vw" className="object-cover" /></div><figcaption className="pt-3 text-center"><span className="font-serif text-2xl block">{item.label}</span><span className="text-sm text-bark/75">{item.detail}</span></figcaption></figure>)}
        </div>
        <blockquote className="max-w-3xl mx-auto mt-12 text-center font-serif italic text-2xl sm:text-3xl leading-snug text-gold-dark">&ldquo;One of the most memorable moments of our wedding was definitely the sunset over the lake.&rdquo;<footer className="font-sans not-italic text-xs mt-3 uppercase tracking-widest text-bark">A Grove Bride</footer></blockquote>
        <div className="mt-9 text-center">
          <a href="#inquire" className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 bg-[#795f3d] hover:bg-[#604a30] text-white px-7 py-4 text-sm font-bold tracking-[.12em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#795f3d]">Schedule a private tour <ArrowRight className="w-5 h-5" aria-hidden /></a>
        </div>
      </section>
      <section className="bg-white border-y border-gold/20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[.8fr_1.2fr] gap-9 lg:gap-14 px-5 py-14 md:py-20">
          <div>
            <p className="text-gold-dark uppercase text-xs tracking-[.2em] font-bold">Let&apos;s plan your day</p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-bark">Come see the magic <em>in person.</em></h2>
            <p className="mt-4 leading-relaxed text-bark">Tell us a bit about your wedding. Our team will check spring date availability, explain the offer and help arrange your private tour.</p>
            <div className="relative aspect-[16/10] mt-7 overflow-hidden"><Image src="/images/grove/barn-drone-dusk.jpg" alt="The Grove reception barn beside the lake at dusk" fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" /></div>
            <p className="mt-4 flex items-start gap-2 text-sm"><MapPin size={18} className="text-gold-dark shrink-0" aria-hidden />844 McBrayer Road, Temple, GA 30179</p>
            <p className="text-sm mt-2">Wedding packages start at $8,500. Ask our team for exact pricing and available dates.</p>
          </div>
          <div id="inquire" className="scroll-mt-6"><SpringInquiry pixelId={pixelId} /></div>
        </div>
      </section>
      <footer className="max-w-6xl mx-auto px-5 py-9 text-center text-sm text-bark/80">
        <p className="font-serif text-2xl text-bark">The Grove at DeFoor Farm</p>
        <p className="mt-2">844 McBrayer Road · Temple, Georgia</p>
        <p className="mt-2"><a className="underline hover:text-gold-dark" href="mailto:info@thegroveatdefoorfarm.com">info@thegroveatdefoorfarm.com</a> · <Link href="/" className="underline hover:text-gold-dark">Explore the venue</Link></p>
        <SpringPixel pixelId={pixelId} />
      </footer>
    </div>
  );
}
