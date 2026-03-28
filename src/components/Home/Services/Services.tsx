import styles from "./Services.module.css";
import home from "@/lang/home.json";
import Link from "next/link";
import { useLang } from "@/contexts/LangContext";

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
    es: "Ver todos →",
    en: "View all →",
    por: "Ver todos →",
  };

  const title = hs.content?.title ?? fallbackTitle[lang];
  const exploreLabel = hs.content?.exploreButton ?? fallbackExplore[lang];
  const list: ServiceLink[] = Array.isArray(hs.services) ? hs.services : [];

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.sectionLabel}>B&B Global</span>
            <h2 className={styles.title}>{title}</h2>
          </div>
          <Link href={`/${lang}/services`} className={styles.viewAll}>
            {fallbackAll[lang]}
          </Link>
        </div>

        <div className={styles.serviceList}>
          {list.map((service, index) => (
            <Link
              href={service.link ?? "#"}
              key={index}
              className={styles.serviceItem}
            >
              <div className={styles.serviceLeft}>
                <span className={styles.serviceIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.serviceName}>{service.title}</span>
              </div>
              <div className={styles.serviceRight}>
                <span className={styles.serviceExplore}>{exploreLabel}</span>
                <span className={styles.serviceArrow}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
