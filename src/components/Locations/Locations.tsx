"use client";
import dynamic from "next/dynamic";
import locations from "@/lang/locations.json";
import { useLang } from "@/contexts/LangContext";
import ExpandableCard from "../ExpandableCard/ExpandableCard";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";

const Map = dynamic(() => import("@/components/Locations/Map"), {
  ssr: false,
});

// ---------- Tipos ----------
type Tag = { item: string; subItems: string[] | null };
type Card = {
  id: string;
  title: string;
  subtitle?: string;
  titleLink?: string;
  location: string | string[];
  lat: number;
  lng: number;
  email: string;
  background: string;
  contactButton: string;
  buttonLink: string;
  tags?: Tag[];
  bigTags?: Tag[] | null;
};
type Lang = "es" | "en" | "por";
type LocationsSchema = Record<Lang, { title: string; cardsContent: Card[] }>;

// ---------- Componente ----------
const Locations: React.FC = () => {
  const lang = useLang() as Lang;
  const { title, cardsContent } = (locations as unknown as LocationsSchema)[lang];

  const searchParams = useSearchParams();

  // Manejo de expand/collapse por query param ?branch=<id>
  const [expandedCards, setExpandedCards] = useState<(string | null)[]>([
    searchParams.get("branch") || null,
  ]);

  const handleCardToggle = (id?: string) => {
    if (id) {
      setExpandedCards((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    } else {
      setExpandedCards([]);
    }
  };

  useEffect(() => {
    // Sincroniza cuando cambia ?branch
    setExpandedCards([searchParams.get("branch") || null]);

    const branch = searchParams.get("branch");
    if (branch) {
      const el = document.getElementById(branch);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 500);
      }
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero header */}
      <section className="bg-primary-container py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-secondary-fixed text-on-secondary-fixed rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-6">
            {lang === "es" ? "Red Global" : lang === "en" ? "Global Network" : "Rede Global"}
          </span>
          <h1 className="font-headline text-5xl font-black text-white mb-4">
            {title}
          </h1>
          <p className="text-on-primary-container text-lg max-w-2xl">
            {lang === "es"
              ? "Conoce nuestras oficinas y puntos de operación alrededor del mundo."
              : lang === "en"
              ? "Discover our offices and operational points around the world."
              : "Conheça nossos escritórios e pontos de operação ao redor do mundo."}
          </p>
        </div>
      </section>

      {/* Map */}
      <div className="max-w-7xl mx-auto px-8 pt-12">
        <Map />
      </div>

      {/* Location cards */}
      <div className="max-w-7xl mx-auto px-8 py-16 space-y-6">
        {cardsContent.map((location, index) => (
          <ExpandableCard
            key={index}
            id={location.id}
            backgroundImage={location.background}
            title={location.title}
            hideTitleOnExpand
            expanded={expandedCards.includes(location.id)}
            onOpen={() => handleCardToggle(location.id)}
            onClose={() => handleCardToggle(location.id)}
          >
            {/* Header con título y dirección */}
            <div className="flex flex-col items-start justify-center gap-3 relative -top-10 -left-8 pl-4 border-l-2 border-secondary-fixed mb-2 lg:-left-8 md:-left-4 sm:left-0 sm:-top-4">
              {location.titleLink && (
                <Link
                  href={location.titleLink}
                  className="font-headline font-extrabold text-2xl flex flex-row items-center gap-2 text-white hover:text-secondary-fixed transition-colors"
                >
                  {location.title}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}

              <div className="flex flex-row items-center gap-12 flex-wrap">
                {Array.isArray(location.location) ? (
                  location.location.map((loc, i) => (
                    <p key={`${location.id}-${i}`} className="flex items-center gap-1.5 font-medium text-sm text-on-primary-container m-0">
                      <MapPin className="w-4 h-4 text-secondary-fixed flex-shrink-0" />
                      {loc}
                    </p>
                  ))
                ) : (
                  <p className="flex items-center gap-1.5 font-medium text-sm text-on-primary-container m-0">
                    <MapPin className="w-4 h-4 text-secondary-fixed flex-shrink-0" />
                    {location.location}
                  </p>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-row flex-wrap items-start justify-start gap-3 -mt-4 w-full">
              {location.bigTags && (
                <>
                  {location.bigTags.map((tag, tagIndex) => (
                    <div
                      key={tagIndex}
                      className="w-1/2 min-h-[60px] p-3 rounded-xl bg-surface-container text-on-surface-variant font-semibold text-sm leading-relaxed box-border"
                    >
                      {tag.item}
                      {tag.subItems && (
                        <ul className="mt-1 list-disc list-inside">
                          {tag.subItems.map((subItem, subIndex) => (
                            <li key={subIndex} className="font-normal text-xs text-on-surface-variant leading-relaxed">
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </>
              )}

              <div className={`flex flex-row flex-wrap items-start justify-start gap-3 ${location.bigTags ? "w-full lg:w-1/2" : "w-full"}`}>
                {location.tags &&
                  location.tags.map((tag, tagIndex) => (
                    <div
                      key={tagIndex}
                      className={`min-h-[60px] p-3 rounded-xl bg-surface-container text-on-surface-variant font-semibold text-sm leading-relaxed box-border ${location.bigTags ? "w-full lg:w-[48%]" : "w-full"}`}
                    >
                      {tag.item}
                      {tag.subItems && (
                        <ul className="mt-1 list-disc list-inside">
                          {tag.subItems.map((subItem, subIndex) => (
                            <li key={subIndex} className="font-normal text-xs text-on-surface-variant leading-relaxed">
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Botón de contacto */}
            <div className="flex justify-end mt-4 w-full">
              <Link
                href={`mailto:${location.email}`}
                className="bg-secondary-fixed text-on-secondary-fixed rounded-full px-6 py-2.5 font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                {location.contactButton}
              </Link>
            </div>
          </ExpandableCard>
        ))}
      </div>
    </div>
  );
};

export default Locations;
