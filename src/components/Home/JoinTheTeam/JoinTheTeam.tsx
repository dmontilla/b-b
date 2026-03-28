"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

const JoinTheTeam = () => {
  const lang = useLang();
  const joinTheTeam = home[lang]?.joinTheTeam;

  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="py-20 bg-surface px-6">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        <div className="bg-primary-container rounded-3xl p-12 md:p-16 relative overflow-hidden flex flex-col items-center text-center">
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary opacity-50 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-secondary-fixed opacity-10 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl">
            <h2 className="font-headline font-black text-4xl md:text-5xl text-white tracking-tight leading-tight">
              {joinTheTeam?.title}
            </h2>
            <p className="text-white/75 text-lg leading-relaxed font-medium">
              {joinTheTeam?.content}
              {joinTheTeam?.email && (
                <Link
                  href={`mailto:${joinTheTeam.email}`}
                  className="text-white font-bold underline underline-offset-2 ml-1"
                >
                  {joinTheTeam.email}
                </Link>
              )}
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <Link
                href="https://www.halaxia.com/empresa/bb-global"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold px-8 py-4 hover:bg-secondary-fixed-dim transition-colors"
              >
                {joinTheTeam?.button ?? "¡Quiero saber más!"}
              </Link>
              <Link
                href={`/${lang}/somos-bb/about-us`}
                className="rounded-full bg-white/10 border border-white/20 text-white font-bold px-8 py-4 hover:bg-white/20 transition-colors"
              >
                {lang === "es" ? "Conocé B&B" : lang === "en" ? "About B&B" : "Sobre a B&B"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinTheTeam;
