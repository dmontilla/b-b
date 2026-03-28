"use client";
import React from "react";
import styles from "./Carousel.module.css";
import { useLang } from "@/contexts/LangContext";
import homeJson from "@/lang/home.json";
import Link from "next/link";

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
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.badgeDotWrapper}>
            <span className={styles.badgePing} />
            <span className={styles.badgeDot} />
          </span>
          <span>{heroData?.badge ?? "Global Logistics"}</span>
        </div>

        <h1
          className={styles.headline}
          dangerouslySetInnerHTML={{ __html: firstSlide.title ?? "" }}
        />

        {firstSlide.subtitle && (
          <p className={styles.subheadline}>{firstSlide.subtitle}</p>
        )}

        <div className={styles.ctaGroup}>
          <Link href={`/${lang}/services`} className={styles.ctaPrimary}>
            {heroData?.primaryCta ?? firstSlide.button ?? "Ver Servicios"}
            <span className={styles.ctaArrow}>→</span>
          </Link>
          <Link href={`/${lang}/somos-bb/about-us`} className={styles.ctaSecondary}>
            {heroData?.secondaryCta ?? "Conócenos"}
          </Link>
        </div>

        {heroData?.stats && heroData.stats.length > 0 && (
          <div className={styles.stats}>
            {heroData.stats.map((stat, i) => (
              <div key={i} className={styles.statItem}>
                <div className={styles.statNumber}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Carousel;
