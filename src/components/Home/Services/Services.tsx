import { Box, Container } from "@mui/material";
import styles from "./Services.module.css";
import home from "@/lang/home.json";
import RightArrow from "@/components/icons/RightArrow";
import Link from "next/link";
import { useLang } from "@/contexts/LangContext";

/** Idiomas soportados */
type LangKey = "es" | "en" | "por";

/** Tipos mínimos para lo que usa esta vista */
type ServiceLink = { title: string; link?: string };
type HomeServices = {
  content?: { title?: string; exploreButton?: string };
  services?: ServiceLink[];
};

/** Helpers tipados (sin any) */
const isObj = (x: unknown): x is Record<string, unknown> =>
  x !== null && typeof x === "object";

const isLangKey = (x: unknown): x is LangKey =>
  x === "es" || x === "en" || x === "por";

/** Acceso seguro a home[lang].services (o home[lang]) */
const getHomeServices = (h: unknown, key: LangKey): HomeServices => {
  if (!isObj(h)) return {};
  const node = h[key as keyof typeof h] as unknown;
  if (!isObj(node)) return {};

  // Algunos JSON traen { services: {...} }, otros directamente el objeto esperado
  const maybeServices = (node as Record<string, unknown>).services as unknown;
  if (isObj(maybeServices)) return maybeServices as HomeServices;

  return node as HomeServices;
};

const Services = () => {
  // Normalizamos el idioma desde el contexto
  const langRaw = useLang();
  const lang: LangKey = isLangKey(langRaw) ? langRaw : "es";

  // Leemos la sección de "services" del home.json de forma segura
  const hs: HomeServices = getHomeServices(home, lang);

  // Fallbacks por idioma si faltan strings en el JSON
  const fallbackTitle: Record<LangKey, string> = {
    es: "Servicios",
    en: "Services",
    por: "Serviços",
  };
  const fallbackExplore: Record<LangKey, string> = {
    es: "Explorar",
    en: "Explore",
    por: "Explorar",
  };

  const title = hs.content?.title ?? fallbackTitle[lang];
  const exploreLabel = hs.content?.exploreButton ?? fallbackExplore[lang];
  const list: ServiceLink[] = Array.isArray(hs.services) ? hs.services : [];

  return (
    <Container className={styles.container}>
      <h3 className={styles.title}>{title}</h3>

      <Box className={styles.services}>
        {list.map((service, index) => (
          <Link href={service.link ?? "#"} key={index} className={styles.service}>
            <p>{service.title}</p>
            <span>
              {exploreLabel}
              <RightArrow />
            </span>
          </Link>
        ))}
      </Box>
    </Container>
  );
};

export default Services;
