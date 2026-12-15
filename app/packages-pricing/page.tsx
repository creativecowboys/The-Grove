import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import {
  PACKAGE_NAME,
  PACKAGE_STARTING_PRICE,
  PACKAGE_DEPOSIT,
  PACKAGE_HIGHLIGHTS,
  PACKAGE_INCLUDES,
  PACKAGE_FAQ,
} from "@/lib/wedding-package";

export const metadata: Metadata = pageMetadata({
  title: "Wedding Packages & Pricing | The Grove at DeFoor Farm",
  description:
    "What's included in the Saturday wedding package at The Grove at DeFoor Farm: 9am–10pm access, up to 200 guests, 4 ceremony sites, bridal suite, groom's lodge and more.",
  path: "/packages-pricing",
});

export default function PackagesPricingPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* ── Header Banner ── */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/grove/barn-drone-dusk.jpg"
            alt="The Barn at The Grove at DeFoor Farm at dusk, with the lake behind it"
            className="w-full h-full object-cover object-center"
            style={{ filter: "brightness(0.35)" }}
          />
        </div>
        <div className="relative z-10 text-center text-white px-6 cursor-default select-none">
          <p className="text-gold-light tracking-[0.3em] text-xs font-bold uppercase mb-4 text-shadow-sm">
            Weddings
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Packages &amp; Pricing
          </h1>
          <div className="w-16 h-px bg-gold-light mx-auto mt-6" />
          <p className="text-white/80 font-serif italic text-lg sm:text-xl mt-4">
            Everything included in the {PACKAGE_NAME}
          </p>
          <p className="mt-6 font-serif text-2xl sm:text-3xl font-bold text-white">
            Packages start at {PACKAGE_STARTING_PRICE}
          </p>
        </div>
      </section>

      {/* ── Overview + package card ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7">
              <span className="text-gold font-bold tracking-[0.2em] text-xs uppercase block mb-3">
                Overview
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-bark font-bold mb-6">
                About the Venue
              </h2>
              <div className="w-12 h-px bg-gold mb-6" />
              <p className="text-bark/85 leading-relaxed text-lg" style={{ textAlign: "justify" }}>
                Surrounded by sprawling green pastures, a lake, and the most beautiful sunsets in
                the West Georgia area, the views here are unmatched. The reception barn has 7,200
                square feet of air-conditioned space, but can easily be converted into open air if
                the season allows.
              </p>
              <p className="text-bark/85 leading-relaxed text-lg mt-4" style={{ textAlign: "justify" }}>
                The property also includes a warming kitchen, multiple fireplaces, a patio area,
                and an outdoor dance floor. We have poured our hearts into creating a beautiful and
                relaxing space for our couples and their loved ones to enjoy a day they won&rsquo;t
                forget.
              </p>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-36">
              <div className="bg-cream border border-bark/10 p-8 sm:p-10 shadow-sm relative">
                <div className="absolute inset-0 border border-gold/20 m-2 pointer-events-none" />
                <p className="text-gold font-bold tracking-[0.2em] text-xs uppercase mb-3">
                  The Package
                </p>
                <h3 className="font-serif text-3xl text-bark font-bold mb-2">{PACKAGE_NAME}</h3>
                <p className="font-script text-3xl text-gold mb-1">Starting at {PACKAGE_STARTING_PRICE}</p>
                <p className="text-taupe text-sm tracking-widest uppercase mb-6">{PACKAGE_DEPOSIT} deposit</p>
                <dl className="grid grid-cols-3 gap-4 border-y border-bark/10 py-6 mb-6 text-center">
                  {PACKAGE_HIGHLIGHTS.map((h) => (
                    <div key={h.label}>
                      <dt className="sr-only">{h.label}</dt>
                      <dd className="font-serif text-lg sm:text-xl text-bark font-bold leading-tight whitespace-nowrap">
                        {h.value}
                      </dd>
                      <dd className="text-taupe text-[11px] tracking-widest uppercase mt-2">
                        {h.label}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="text-taupe text-sm leading-relaxed mb-6">
                  Please fill out our inquiry form for exact pricing and availability, or to
                  schedule a walk-through.
                </p>
                <Link
                  href="/contact"
                  className="group w-full inline-flex items-center justify-center gap-3 bg-gold hover:bg-gold-dark text-white text-sm font-bold tracking-widest uppercase py-4 transition-all duration-300 shadow-md shadow-gold/10"
                >
                  Book a Tour
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-xs font-bold uppercase mb-4">
              All Rentals Include
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-bark">
              What&rsquo;s Included
            </h2>
            <div className="w-16 h-px bg-gold mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PACKAGE_INCLUDES.map((group) => (
              <div key={group.title} className="bg-white p-8 sm:p-10 shadow-sm">
                <h3 className="font-serif text-2xl text-bark font-bold mb-2">{group.title}</h3>
                <div className="w-8 h-px bg-gold mb-6" />
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item.text} className="flex items-start gap-4">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cream text-gold flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-bark/80 text-base leading-relaxed">
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="underline decoration-gold/40 underline-offset-4 hover:text-bark hover:decoration-gold transition-colors"
                          >
                            {item.text}
                          </Link>
                        ) : (
                          item.text
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold tracking-[0.3em] text-xs font-bold uppercase mb-4">
              Good to Know
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-bark font-bold">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-px bg-gold mx-auto mt-6" />
          </div>
          <div className="divide-y divide-bark/10 border-y border-bark/10">
            {PACKAGE_FAQ.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-serif text-xl text-bark">
                  {item.q}
                  <span className="text-gold text-2xl leading-none transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-bark/75 leading-relaxed mt-4">{item.a}</p>
              </details>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl text-bark mb-4">
              Come Experience The Grove
            </h2>
            <p className="text-taupe text-sm tracking-widest uppercase mb-8">
              Private tours are available by appointment.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-dark text-white text-sm font-bold tracking-widest uppercase px-10 py-5 transition-colors duration-200"
            >
              Book a Tour <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
