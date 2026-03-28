"use client";
import React, { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import ExpandableCard from "../ExpandableCard/ExpandableCard";
import services from "@/lang/services.json";
import InnerCard from "../ExpandableCard/InnerCard";
import { useLang } from "@/contexts/LangContext";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import FeatureCard from "../ExpandableCard/FeatureCard";
import Image from "next/image";
import StepCard from "../ExpandableCard/StepCard";
import ProjectCard from "../ExpandableCard/ProjectCard";

/** Tipos mínimos */
type LangJsonKey = "es" | "en" | "por";

type InnerCardItem = { label: string; link?: string };
type InnerCardData = {
  title?: string | null;
  type?: string | null;
  image?: string | null;
  description?: string | null;
  button?: { text: string; link: string } | null;
  items?: InnerCardItem[] | null;
  itemsLayout?: "twoColumns" | "wrap" | "column" | null;
};
type FeatureCardData = { title?: string | null; image?: string | null; description?: string | null };
type StepCardData = { number?: string | null; title?: string | null; note?: string | null; description?: string[] | null };
type ProjCardData = { name?: string | null; capacityText?: string | null; capacity?: string | null; location?: string | null; description?: string | null; image?: string | null };

type ServiceSection = {
  title: string;
  description?: string | null;
  subDescription?: string | null;
  button?: { text: string; link: string } | null;
  innerCards?: InnerCardData[] | null;
  featureCards?: FeatureCardData[] | null;
  stepCards?: StepCardData[] | null;
  projectCards?: ProjCardData[] | null;
};

/** Slug util tolerante */
const slugOf = (v: unknown) =>
  String(v ?? "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const Services: React.FC = () => {
  /** Idioma crudo del contexto: siempre "es" | "us" | "pr" en tu app */
  const raw = String(useLang()).toLowerCase() as "es" | "en" | "por";

  /** Mapeo fijo al JSON: es/en/por */
  const map: Record<"es" | "en" | "por", LangJsonKey> = { es: "es", en: "en", por: "por" };
  const key: LangJsonKey = map[raw];

  /** Lista de servicios del idioma */
  const langServices: ServiceSection[] =
    (services as Record<LangJsonKey, ServiceSection[]>)[key] ?? [];

  /** Estado del acordeón abierto (slug) */
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const searchParams = useSearchParams();

  /** ref map for project card scroll containers */
  const scrollRefs = useRef<Record<string, HTMLDivElement | null>>({});

  /** 1) Abrir por URL (?expanded=...) — tolera ?expanded=legales&compliance */
  useEffect(() => {
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");

    const values: string[] = [];
    const main = params.get("expanded");
    if (main) values.push(main);

    // Repara ?expanded=legales&compliance → "compliance" llega como key sin valor
    for (const [k, v] of params.entries()) {
      if (k !== "expanded" && (v === null || v === "")) values.push(k);
    }

    const candidate = slugOf(values.filter(Boolean).join(" ").trim());
    const ok = langServices.some((s) => slugOf(s.title) === candidate);
    setExpandedId(ok ? candidate : null);
  }, [searchParams, langServices]);

  /** 2) Posicionamiento cuando cambia el abierto */
  useEffect(() => {
    if (!expandedId) return;
    const t = setTimeout(() => {
      const el = document.getElementById(expandedId) as HTMLElement | null;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
    return () => clearTimeout(t);
  }, [expandedId]);

  return (
    <div className="min-h-screen bg-surface pt-20 md:pt-24">
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-4">
        {langServices.map((service) => {
          const s = slugOf(service.title);

          const seeMoreCards = (service.innerCards ?? []).filter(c => !!(c?.description || c?.image || c?.button));

          return (
            <ExpandableCard
              key={service.title}
              id={s}
              title={service.title}
              expanded={expandedId === s}
              onOpen={() => {
                setExpandedId(s);
                const params = new URLSearchParams(window.location.search);
                params.set("expanded", s);
                window.history.replaceState({}, "", `?${params.toString()}`);
              }}
              onClose={() => {
                setExpandedId(null);
                const params = new URLSearchParams(window.location.search);
                params.delete("expanded");
                window.history.replaceState({}, "", `?${params.toString()}`);
              }}
            >
              {service.description && (
                <p className="font-body text-on-surface-variant leading-relaxed">
                  {service.description}
                </p>
              )}

              {/* ----- innerCards (non-seeMore) ----- */}
              {service.innerCards?.map((card, index) => {
                const hasItems = Array.isArray(card.items) && card.items.length > 0;

                if (service.title === "Customer Experience") return null;

                const itemsClass =
                  card.itemsLayout === "twoColumns"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 w-full"
                    : card.itemsLayout === "wrap"
                    ? "flex flex-wrap gap-x-5 gap-y-2"
                    : "flex flex-col gap-2";

                return (
                  <InnerCard key={index} title={card.title ?? undefined} type={card.type ?? undefined}>
                    {card.title && (
                      <h3 className="font-headline text-xl font-bold text-primary">
                        {card.title}
                      </h3>
                    )}

                    {hasItems && (
                      <div className={itemsClass}>
                        {card.items!.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex gap-2 items-start">
                            <CheckCircle2
                              size={16}
                              className="text-secondary mt-0.5 shrink-0"
                            />
                            {item.link ? (
                              <Link
                                href={item.link}
                                className="text-on-surface text-sm leading-relaxed hover:text-secondary transition-colors"
                              >
                                {item.label}
                              </Link>
                            ) : (
                              <p className="text-on-surface text-sm leading-relaxed">
                                {item.label}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </InnerCard>
                );
              })}

              {/* ----- seeMore cards (feature-style) ----- */}
              {seeMoreCards.length > 0 && (
                <FeatureCard>
                  {seeMoreCards.map((card, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-3 text-center"
                    >
                      {card.image && (
                        <Image
                          src={card.image}
                          alt={card.title ?? "image"}
                          width={100}
                          height={100}
                          className="w-16 h-16 object-contain"
                        />
                      )}
                      {card.title && (
                        <h3 className="font-headline font-bold text-primary text-sm">
                          {card.title}
                        </h3>
                      )}
                      {card.description && (
                        <p className="text-xs text-on-surface-variant">
                          {card.description}
                        </p>
                      )}
                      {card.button && (
                        <Link href={card.button.link}>
                          <button className="inline-flex items-center gap-2 bg-primary-container text-white rounded-full px-6 py-2.5 font-bold text-sm mt-2">
                            {card.button.text}
                          </button>
                        </Link>
                      )}
                    </div>
                  ))}
                </FeatureCard>
              )}

              {/* ----- Feature Cards ----- */}
              {service.featureCards && service.featureCards.length > 0 && (
                <FeatureCard>
                  {service.featureCards.map((card, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-3 text-center"
                    >
                      {card.image && (
                        <Image
                          src={card.image}
                          alt={card.title ?? "feature"}
                          width={100}
                          height={100}
                          className="w-16 h-16 object-contain"
                        />
                      )}
                      {card.title && (
                        <h3 className="font-headline font-bold text-primary text-sm">
                          {card.title}
                        </h3>
                      )}
                      {card.description && (
                        <p className="text-xs text-on-surface-variant">
                          {card.description}
                        </p>
                      )}
                    </div>
                  ))}
                </FeatureCard>
              )}

              {/* ----- Step Cards ----- */}
              {service.stepCards && service.stepCards.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                  {service.stepCards.map((card, index) => (
                    <StepCard key={index}>
                      <div className="flex items-center gap-3">
                        {card.number && (
                          <p className="font-headline text-4xl font-black text-secondary-fixed">
                            {card.number}
                          </p>
                        )}
                        {card.title && (
                          <h3 className="font-headline font-bold text-white">
                            {card.title}
                          </h3>
                        )}
                      </div>
                      {card.note && (
                        <p className="bg-white/10 rounded-lg px-3 py-2 text-xs text-secondary-fixed">
                          {card.note}
                        </p>
                      )}
                      {card.description && (
                        <div className="space-y-1">
                          {card.description.map((descr, i) => (
                            <p
                              key={i}
                              className="text-sm text-on-primary-container flex gap-2"
                            >
                              <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-secondary-fixed inline-block" />
                              {descr}
                            </p>
                          ))}
                        </div>
                      )}
                    </StepCard>
                  ))}
                </div>
              )}

              {/* ----- Project Cards ----- */}
              {service.projectCards && service.projectCards.length > 0 && (
                <div className="space-y-3">
                  <div
                    ref={(el) => { scrollRefs.current[s] = el; }}
                    className="flex gap-6 overflow-x-auto pb-4 snap-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {service.projectCards.map((card, index) => (
                      <ProjectCard key={index}>
                        {card.image && (
                          <Image
                            src={card.image}
                            alt={card.name ?? "project"}
                            width={1000}
                            height={1000}
                            className="w-full h-48 object-cover"
                          />
                        )}
                        <div className="p-5 space-y-2 flex flex-col flex-1">
                          {card.name && (
                            <p className="font-headline font-bold text-primary">
                              {card.name}
                            </p>
                          )}
                          {card.capacity && (
                            <div className="flex gap-2 items-center">
                              <p className="text-xs text-on-surface-variant">
                                {card.capacityText}
                              </p>
                              <p className="text-xs text-on-surface-variant font-semibold">
                                {card.capacity}
                              </p>
                            </div>
                          )}
                          {card.location && (
                            <p className="text-xs text-on-surface-variant">
                              {card.location}
                            </p>
                          )}
                          {card.description && (
                            <p className="text-sm text-on-surface-variant">
                              {card.description}
                            </p>
                          )}
                        </div>
                      </ProjectCard>
                    ))}
                  </div>

                  {/* Scroll controls */}
                  <div className="flex justify-center gap-3">
                    <button
                      aria-label="Scroll left"
                      onClick={() => {
                        const container = scrollRefs.current[s];
                        if (container) container.scrollBy({ left: -260, behavior: "smooth" });
                      }}
                      className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary hover:bg-surface-container-low transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      aria-label="Scroll right"
                      onClick={() => {
                        const container = scrollRefs.current[s];
                        if (container) container.scrollBy({ left: 260, behavior: "smooth" });
                      }}
                      className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary hover:bg-surface-container-low transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}

              {/* ----- Sub-description + CTA button ----- */}
              {(service.subDescription || service.button) && (
                <div className="flex flex-col items-center gap-5 pt-2 w-full">
                  {service.subDescription && (
                    <p className="font-body font-semibold text-base text-on-surface text-center leading-relaxed">
                      {service.subDescription}
                    </p>
                  )}
                  {service.button && (
                    <Link
                      href={
                        service.button.link
                          ? `${service.button.link}?service=${encodeURIComponent(service.title)}`
                          : "#"
                      }
                    >
                      <button className="inline-flex items-center gap-2 bg-primary-container text-white rounded-full px-6 py-2.5 font-headline font-bold text-sm">
                        {service.button.text}
                      </button>
                    </Link>
                  )}
                </div>
              )}
            </ExpandableCard>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
