"use client";
import { useLang } from "@/contexts/LangContext";
import differential from "@/lang/our-differential.json";
import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { CERTS } from "@/utils/home";
import Image from "next/image";
import Link from "next/link";

const OurDifferential = () => {
  const lang = useLang();
  const content = differential[lang];

  const [expandedCerts, setExpandedCerts] = useState<boolean[]>(
    Array(content.certifications.items.length).fill(false)
  );

  const [expandedInfra, setExpandedInfra] = useState<boolean[]>(
    Array(content.infrastructure.cards.length).fill(false)
  );

  const handleExpandClick = (index: number) => {
    setExpandedCerts((prev) =>
      prev.map((val, i) => (i === index ? !val : val))
    );
  };

  const handleInfraExpandClick = (index: number) => {
    setExpandedInfra((prev) =>
      prev.map((val, i) => (i === index ? !val : val))
    );
  };

  const ImageSvg = ({ index }: { index: number }) => {
    const cert = CERTS[index];
    if (!cert) return null;
    const SvgComponent = cert.ImageSvg;
    return (
      <div className="w-16 h-16 flex items-center justify-center text-secondary">
        <SvgComponent />
      </div>
    );
  };

  return (
    <div className="overflow-hidden">
      {/* Certifications Section */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-16">
            {content.certifications.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.certifications.items.map((item, index) => (
              <div key={index} className="flex flex-col gap-4">
                <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-ambient flex flex-col items-center gap-4 text-center">
                  <ImageSvg index={index} />
                  <h3 className="font-headline text-lg font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm font-body">
                    {item.subtitle}
                  </p>

                  {/* Expand/Collapse */}
                  <button
                    className="flex items-center gap-1 text-secondary font-semibold text-sm mt-2"
                    onClick={() => handleExpandClick(index)}
                  >
                    {expandedCerts[index] ? item.buttonMenos : item.buttonMas}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 text-secondary-fixed ${
                        expandedCerts[index] ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedCerts[index] && (
                    <p className="bg-surface-container-low rounded-xl p-6 mt-2 text-on-surface-variant text-sm leading-relaxed w-full text-left">
                      {item.content}
                    </p>
                  )}
                </div>

                <Link
                  href={item.file}
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                  className="flex items-center justify-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-bold text-sm py-3 px-6 rounded-xl hover:bg-secondary-fixed-dim transition-colors"
                >
                  {item.seeCert}
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Technology Section */}
      <section className="bg-primary py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-16 text-center">
            {content.infrastructure.title}
          </h2>

          {/* Infrastructure cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {content.infrastructure.cards.map((card, index) => (
              <div
                key={index}
                className="bg-primary-container rounded-xl p-8 border-l-4 border-secondary-fixed pl-8"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0">
                    <Image
                      src={index === 0 ? "/Disaster.webp" : "/Support.webp"}
                      alt={card.title}
                      width={56}
                      height={56}
                      className="rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline text-lg font-bold text-white mb-2">
                      {card.title}
                    </h3>
                    <p
                      className={`text-on-primary-container text-sm font-body leading-relaxed ${
                        expandedInfra[index] ? "" : "line-clamp-3"
                      }`}
                    >
                      {card.text}
                    </p>
                  </div>
                </div>
                <button
                  className="flex items-center gap-1 text-secondary-fixed font-semibold text-sm mt-2"
                  onClick={() => handleInfraExpandClick(index)}
                >
                  {expandedInfra[index] ? card.buttonMenos : card.buttonMas}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      expandedInfra[index] ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Datacenters + Systems */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary-container rounded-xl p-6">
              <div className="border-l-4 border-secondary-fixed pl-6">
                <p className="font-headline font-bold text-white text-base mb-3">
                  {content.infrastructure.datacenters.title}
                </p>
                <ul className="list-disc list-inside space-y-1">
                  {content.infrastructure.datacenters.items.map((dc, idx) => (
                    <li key={idx} className="text-secondary-fixed text-sm font-body">
                      {dc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-primary-container rounded-xl p-6">
              <div className="border-l-4 border-secondary-fixed pl-6">
                <p className="font-headline font-bold text-white text-base mb-3">
                  {content.infrastructure.systems.title}
                </p>
                <ul className="list-disc list-inside space-y-1">
                  {content.infrastructure.systems.items.map(
                    (sys: string, idx: number) => (
                      <li key={idx} className="text-secondary-fixed text-sm font-body">
                        {sys}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance / Feedback Section */}
      <section className="bg-surface-container-low py-24 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 text-center">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
            {content.feedback.title}
          </h2>
          <p className="text-on-surface-variant font-body text-base leading-relaxed max-w-2xl">
            {content.feedback.text}
          </p>
          <Link
            href={content.feedback.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold font-body text-sm py-3 px-8 rounded-xl hover:bg-primary-container transition-colors"
          >
            {content.feedback.button}
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OurDifferential;
