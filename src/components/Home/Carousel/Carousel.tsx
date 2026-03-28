"use client";
import React from "react";
import { useLang } from "@/contexts/LangContext";
import homeJson from "@/lang/home.json";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LOCALES = ["es", "en", "por"] as const;
type Lang = typeof LOCALES[number];

type HeroStat = { number: string; label: string };
type HeroData = {
  badge?: string;
  primaryCta?: string;
  secondaryCta?: string;
  stats?: HeroStat[];
};
type SlideData = { title?: string; subtitle?: string; button?: string };
type HomeDict = Record<Lang, { slides?: SlideData[]; hero?: HeroData }>;

const Carousel = () => {
  const langRaw = useLang();
  const lang: Lang = (LOCALES as readonly string[]).includes(langRaw)
    ? (langRaw as Lang)
    : "es";

  const home = homeJson as unknown as HomeDict;
  const slides = home[lang]?.slides ?? [];
  const firstSlide = slides[0] ?? {};
  const heroData = home[lang]?.hero;

  return (
    <section className="min-h-screen bg-primary-container relative flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary opacity-50 blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-secondary-fixed opacity-5 blur-3xl -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-28 w-full flex flex-col items-start">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-fixed opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-fixed" />
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-white/80">
            {heroData?.badge ?? "Global Logistics"}
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-headline font-black text-5xl md:text-7xl text-white leading-tight tracking-tight max-w-4xl mb-6 [&_strong]:text-secondary-fixed"
          dangerouslySetInnerHTML={{ __html: firstSlide.title ?? "" }}
        />

        {/* Subtitle */}
        {firstSlide.subtitle && (
          <p className="text-white/70 text-xl max-w-xl leading-relaxed mb-10">
            {firstSlide.subtitle}
          </p>
        )}

        {/* CTA Group */}
        <div className="flex flex-wrap gap-4 mb-20">
          <Link
            href={`/${lang}/services`}
            className="inline-flex items-center gap-2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold px-8 py-4 text-base hover:bg-secondary-fixed-dim transition-colors"
          >
            {heroData?.primaryCta ?? firstSlide.button ?? "Ver Servicios"}
            <ArrowRight size={18} />
          </Link>
          <Link
            href={`/${lang}/somos-bb/about-us`}
            className="inline-flex items-center rounded-full bg-white/10 border border-white/20 text-white font-bold px-8 py-4 text-base hover:bg-white/20 transition-colors"
          >
            {heroData?.secondaryCta ?? "Conócenos"}
          </Link>
        </div>

        {/* Stats Grid */}
        {heroData?.stats && heroData.stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {heroData.stats.map((stat, i) => (
              <div key={i} className="glass-panel rounded-2xl p-6 flex flex-col gap-1">
                <div className="font-headline font-black text-3xl text-primary-container leading-none">
                  {stat.number}
                </div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Carousel;
