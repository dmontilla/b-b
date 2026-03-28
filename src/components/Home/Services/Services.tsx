import home from "@/lang/home.json";
import Link from "next/link";
import { useLang } from "@/contexts/LangContext";
import { ArrowRight } from "lucide-react";

type LangKey = "es" | "en" | "por";
type ServiceLink = { title: string; link?: string };
type HomeServices = {
  content?: { title?: string; exploreButton?: string };
  services?: ServiceLink[];
};

const isObj = (x: unknown): x is Record<string, unknown> =>
  x !== null && typeof x === "object";
const isLangKey = (x: unknown): x is LangKey =>
  x === "es" || x === "en" || x === "por";

const getHomeServices = (h: unknown, key: LangKey): HomeServices => {
  if (!isObj(h)) return {};
  const node = h[key as keyof typeof h] as unknown;
  if (!isObj(node)) return {};
  const maybeServices = (node as Record<string, unknown>).services as unknown;
  if (isObj(maybeServices)) return maybeServices as HomeServices;
  return node as HomeServices;
};

const Services = () => {
  const langRaw = useLang();
  const lang: LangKey = isLangKey(langRaw) ? langRaw : "es";
  const hs: HomeServices = getHomeServices(home, lang);

  const fallbackTitle: Record<LangKey, string> = {
    es: "Nuestros Servicios",
    en: "Our Services",
    por: "Nossos Serviços",
  };
  const fallbackExplore: Record<LangKey, string> = {
    es: "Explorar",
    en: "Explore",
    por: "Explorar",
  };
  const fallbackAll: Record<LangKey, string> = {
    es: "Ver todos",
    en: "View all",
    por: "Ver todos",
  };

  const title = hs.content?.title ?? fallbackTitle[lang];
  const exploreLabel = hs.content?.exploreButton ?? fallbackExplore[lang];
  const list: ServiceLink[] = Array.isArray(hs.services) ? hs.services : [];

  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-xl">
            <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">
              B&amp;B Global
            </span>
            <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface tracking-tight leading-tight">
              {title}
            </h2>
          </div>
          <Link
            href={`/${lang}/services`}
            className="inline-flex items-center gap-2 text-sm font-bold text-primary-container hover:text-primary transition-colors flex-shrink-0"
          >
            {fallbackAll[lang]}
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Service List */}
        <div className="flex flex-col">
          {list.map((service, index) => (
            <Link
              href={service.link ?? "#"}
              key={index}
              className="emerald-trace group flex items-center justify-between py-6 border-t border-outline-variant last:border-b hover:bg-surface-container-low transition-colors px-2 rounded-sm"
            >
              <div className="flex items-center gap-6">
                <span className="text-xs font-bold text-on-surface-variant w-7 flex-shrink-0 font-body tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-headline font-bold text-xl text-on-surface group-hover:text-primary-container transition-colors">
                  {service.title}
                </span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="hidden md:block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  {exploreLabel}
                </span>
                <ArrowRight
                  size={18}
                  className="text-on-surface-variant group-hover:text-primary-container group-hover:translate-x-1 transition-all"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
