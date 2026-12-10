import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PACKAGE_NAME, PACKAGE_HIGHLIGHTS } from "@/lib/wedding-package";

/** Short pointer to /packages-pricing, used on the homepage and wedding pages. */
export default function PackageTeaser() {
  return (
    <section className="py-20 lg:py-24 bg-[#2a2620]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-gold-light tracking-[0.3em] text-xs font-bold uppercase mb-4">
          Packages &amp; Pricing
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white">
          The {PACKAGE_NAME}
        </h2>
        <div className="w-16 h-px bg-gold-light mx-auto mt-6 mb-12" />

        <dl className="grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl mx-auto mb-12">
          {PACKAGE_HIGHLIGHTS.map((h) => (
            <div key={h.label} className="border-t border-gold/40 pt-5">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-serif text-xl sm:text-4xl text-white leading-tight whitespace-nowrap">{h.value}</dd>
              <dd className="text-white/55 text-[10px] sm:text-xs tracking-widest uppercase mt-2">
                {h.label}
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-white/70 leading-relaxed max-w-2xl mx-auto mb-10">
          Bridal suite, groom&rsquo;s lodge, the Open Air Chapel, a month-of wedding coordinator,
          tables and cross back chairs, a custom white bar and more, all in one package.
        </p>

        <Link
          href="/packages-pricing"
          className="inline-flex items-center gap-3 bg-gold hover:bg-gold-dark text-white text-sm font-bold tracking-widest uppercase px-10 py-4 transition-colors duration-200"
        >
          See What&rsquo;s Included <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
