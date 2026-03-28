"use client";
import Link from "next/link";
import { CERTS, VIDEO } from "@/utils/home";
import { useState } from "react";
import Play from "@/components/icons/Play";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";
import { CheckCircle2 } from "lucide-react";

type LangKey = "es" | "en" | "por";
type HomeCertContent = {
  title1?: string;
  title2?: string;
  button1?: string;
  button1Link?: string;
  textHTML?: string;
  button2?: string;
  button2Link?: string;
};
type HomeCertifications = {
  content?: HomeCertContent;
  certs?: Array<{ description?: string }>;
};
type HomeLangNode = { certifications?: HomeCertifications };
type HomeJson = Record<LangKey, HomeLangNode>;
const isLangKey = (x: unknown): x is LangKey =>
  x === "es" || x === "en" || x === "por";

const Certifications = () => {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const langRaw = useLang();
  const lang: LangKey = isLangKey(langRaw) ? langRaw : "es";
  const node = (home as unknown as HomeJson)[lang]?.certifications;
  const content = node?.content;
  const certs = Array.isArray(node?.certs) ? node!.certs : [];

  if (!content) return null;

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="block text-xs font-bold uppercase tracking-widest text-secondary mb-4">
            Calidad &amp; Confianza
          </span>
          <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface tracking-tight">
            {content.title1 ?? ""}
          </h2>
        </div>

        {/* Cert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CERTS?.map(({ ImageSvg }, index) => (
            <div
              key={index}
              className="bg-surface-container-low rounded-2xl p-10 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform shadow-ambient"
            >
              <CheckCircle2 size={40} className="text-secondary" />
              <ImageSvg className="w-14 h-14" />
              <p className="font-semibold text-sm text-on-surface leading-snug">
                {certs?.[index]?.description ?? ""}
              </p>
            </div>
          ))}
        </div>

        {/* Primary CTA */}
        <div className="flex justify-center mb-12">
          <Link
            href={content.button1Link ?? "#"}
            className="rounded-full bg-primary-container text-white font-bold px-8 py-4 hover:bg-primary transition-colors"
          >
            {content.button1 ?? ""}
          </Link>
        </div>

        {/* Video */}
        <div className="mb-12">
          {!videoPlaying ? (
            <div
              className="w-full h-80 md:h-96 bg-primary rounded-2xl flex items-center justify-center cursor-pointer bg-cover bg-center hover:opacity-90 transition-opacity overflow-hidden"
              style={{ backgroundImage: "url('/VideoBgd.webp')" }}
              onClick={() => setVideoPlaying(true)}
            >
              <Play />
            </div>
          ) : (
            <iframe
              className="w-full h-80 md:h-96 rounded-2xl border-0 block"
              src={VIDEO}
              title="B&B Global"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          )}
        </div>

        {/* Compliance CTA Block */}
        <div className="bg-primary-container rounded-2xl p-10 md:p-16 flex flex-col gap-6">
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            {content.title2 ?? ""}
          </h2>
          <p
            className="text-white/70 leading-relaxed max-w-3xl [&_strong]:text-secondary-fixed [&_strong]:font-bold"
            dangerouslySetInnerHTML={{ __html: content.textHTML ?? "" }}
          />
          <Link
            href={content.button2Link ?? "#"}
            rel="noopener noreferrer nofollow"
            target="_blank"
            className="self-start rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold px-8 py-3 hover:bg-secondary-fixed-dim transition-colors"
          >
            {content.button2 ?? ""}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
