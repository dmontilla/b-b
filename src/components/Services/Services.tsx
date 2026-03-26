"use client";
import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./Services.module.css";
import { Box, Button, Container, useMediaQuery, useTheme } from "@mui/material";
import ExpandableCard from "../ExpandableCard/ExpandableCard";
import services from "@/lang/services.json";
import InnerCard from "../ExpandableCard/InnerCard";
import { useLang } from "@/contexts/LangContext";
import Link from "next/link";
import Bullet from "../icons/Bullet";
import FeatureCard from "../ExpandableCard/FeatureCard";
import Image from "next/image";
import StepCard from "../ExpandableCard/StepCard";
import ProjectCard from "../ExpandableCard/ProjectCard";
import { ExpandMore } from "@mui/icons-material";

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
      // Tomamos el acordeón expandido por clase de MUI
      const el = document.querySelector(".MuiAccordion-root.Mui-expanded") as HTMLElement | null;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450); // leve delay para dejar terminar la animación
    return () => clearTimeout(t);
  }, [expandedId]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Container className={`${styles.container} ${styles.withAppBarOffset}`}>
      <Box className={styles.background}>
        {langServices.map((service) => {
          const s = slugOf(service.title);
          
          const seeMoreCards = (service.innerCards ?? []).filter(c => !!(c?.description || c?.image || c?.button));
          //const hasSeeMore = !!(c.description || c.image || c.button);

          return (
            <ExpandableCard
              key={service.title}
              title={service.title}
              expanded={expandedId === s}
              onOpen={() => {
                setExpandedId(s);
                const params = new URLSearchParams(window.location.search);
                params.set("expanded", s); // siempre guardamos slug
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
                <p className={styles.description}>{service.description}</p>
              )}

              {/* ----- Desktop: innerCards ----- */}
              {!isMobile &&  service.innerCards?.map((card, index) => {
                const hasItems = Array.isArray(card.items) && card.items.length > 0;

                if(service.title == "Customer Experience") return null;

                return (
                  
                    <InnerCard key={index} title={card.title ?? undefined} type={card.type ?? undefined}>
                    {card.title && <h3 className={styles.innerCardTitle}>{card.title}</h3>}

                    {hasItems && (
                      <Box
                        className={
                          card.itemsLayout === "twoColumns"? styles.itemsContainerTwoColumns
                            : card.itemsLayout === "wrap"? styles.itemsContainerWrap
                            : styles.itemsContainerColumn
                        }
                      >
                        {card.items!.map((item, itemIndex) => (
                          <Box key={itemIndex} className={styles.itemContainer}>
                            <Bullet className={styles.bullet} />
                            {item.link ? (
                              <Link href={item.link} className={styles.item}>
                                {item.label}
                              </Link>
                            ) : (
                              <p className={styles.item}>{item.label}</p>
                            )}
                          </Box>
                        ))}
                      </Box>
                    )}
                  
                  </InnerCard>
                );
              })}

              {/* ----- Mobile: innerCards ----- */}
              {isMobile && !seeMoreCards && service.innerCards?.map((card, index) => {
                const hasItems = Array.isArray(card.items) && card.items.length > 0;

                if(service.title == "Customer Experience") return null;

                return (
                  <InnerCard key={index} title={card.title ?? undefined} type={card.type ?? undefined}>
                    {hasItems && (
                      <Box
                        className={
                          card.itemsLayout === "twoColumns"
                            ? styles.itemsContainerTwoColumns
                            : card.itemsLayout === "wrap"
                            ? styles.itemsContainerWrap
                            : styles.itemsContainerColumn
                        }
                      >
                        {card.items!.map((item, itemIndex) => (
                          <Box key={itemIndex} className={styles.itemContainer}>
                            <Bullet className={styles.bullet} />
                            {item.link ? (
                              <Link href={item.link} className={styles.item}>
                                {item.label}
                              </Link>
                            ) : (
                              <p className={styles.item}>{item.label}</p>
                            )}
                          </Box>
                        ))}
                      </Box>
                    )}

                   {/*  {hasSeeMore && (
                      <FeatureCard>
                       <Box className={styles.featureCardContainer}>
                        {card.image && (
                          <Image
                            src={card.image}
                            alt={card.title ?? "image"}
                            width={100}
                            height={100}
                            className={styles.featureCardImage}
                          />
                        )}
                        {card.description && (
                          <p className={styles.featureCardDescription}>{card.description}</p>
                        )}
                        {card.button && (
                          <Link className={styles.buttonLink} href={card.button.link}>
                            <Button variant="contained" className={styles.innerButton}>
                              {card.button.text}
                            </Button>
                          </Link>
                        )}
                        </Box>
                      </FeatureCard>
                    )} */}
                  </InnerCard>
                );
              })}

              {seeMoreCards.length > 0 && (
                <FeatureCard>
                 
                  {seeMoreCards.map((card, index) => (
                    <Box key={index} className={styles.featureCardContainer}>
                      {card.image && (
                        <Image
                          src={card.image}
                          alt={card.title ?? "image"}
                          width={100}
                          height={100}
                          className={styles.featureCardImage}
                        />
                      )}
                         {card.title && <h3 className={styles.innerCardTitle}>{card.title}</h3>}
                        
                        {card.description && (
                        <p className={styles.featureCardDescription}>{card.description}</p>
                      )}
                      {card.button && (
                        <Link className={styles.buttonLink} href={card.button.link}>
                          <Button variant="contained" className={styles.innerButton}>
                            {card.button.text}
                          </Button>
                        </Link>
                      )}
                    </Box>
                  ))}   
                </FeatureCard>
              )}


              {/* ----- Feature Cards ----- */}
              {service.featureCards && service.featureCards.length > 0 && (
                <FeatureCard>
                  {service.featureCards.map((card, index) => (
                    <Box key={index} className={styles.featureCardContainer}>
                      {card.image && (
                        <Image
                          src={card.image}
                          alt={card.title ?? "feature"}
                          width={100}
                          height={100}
                          className={styles.featureCardImage}
                        />
                      )}
                      {card.title && <h3 className={styles.innerCardTitle}>{card.title}</h3>}
                      {card.description && (
                        <p className={styles.featureCardDescription}>{card.description}</p>
                      )}
                    </Box>
                  ))}
                </FeatureCard>
              )}

              {/* ----- Step Cards ----- */}
              {service.stepCards && service.stepCards.length > 0 && (
                <Box className={styles.stepCardsContainer}>
                  {service.stepCards.map((card, index) => (
                    <StepCard key={index}>
                      <Box display="flex" justifyContent="start" alignItems="center" gap="10px">
                        {card.number && <p className={styles.stepCardNumber}>{card.number}</p>}
                        {card.title && <h3 className={styles.stepCardTitle}>{card.title}</h3>}
                      </Box>
                      {card.note && <p className={styles.stepCardNotes}>{card.note}</p>}
                      {card.description?.map((descr, i) => (
                        <p className={styles.stepCardDescription} key={i}>{descr}</p>
                      ))}
                    </StepCard>
                  ))}
                </Box>
              )}

              {/* ----- Project Cards ----- */}
              {service.projectCards && service.projectCards.length > 0 && (
                <>
                  <Box className={styles.projectCardsContainer}>
                    {service.projectCards.map((card, index) => (
                      <ProjectCard key={index}>
                        <Box className={styles.projectCardContent}>
                          {card.name && <p className={styles.projectCardItem}>{card.name}</p>}
                          {card.capacity && (
                            <Box display="flex" gap="10px">
                              <p className={styles.projectCardItem}>{card.capacityText}</p>
                              <p className={styles.projectCardCapacity}>{card.capacity}</p>
                            </Box>
                          )}
                          {card.location && <p className={styles.projectCardItem}>{card.location}</p>}
                          {card.description && (
                            <p className={styles.projectCardDescription}>{card.description}</p>
                          )}
                        </Box>
                        {card.image && (
                          <Image
                            src={card.image}
                            alt={card.name ?? "project"}
                            width={1000}
                            height={1000}
                            className={styles.projectCardImage}
                          />
                        )}
                      </ProjectCard>
                    ))}
                  </Box>

                  {/* Controles de scroll horizontal */}
                  <Box className={styles.proyectsControls}>
                    <ExpandMore
                      viewBox="0 0 24 24"
                      color="secondary"
                      className={styles.proyectsScrollButtonLeft}
                      aria-label="Scroll left"
                      onClick={() => {
                        const container = document.querySelector(`.${styles.projectCardsContainer}`);
                        if (container) (container as HTMLElement).scrollBy({ left: -260, behavior: "smooth" });
                      }}
                    />
                    <ExpandMore
                      color="secondary"
                      className={styles.proyectsScrollButtonRight}
                      aria-label="Scroll right"
                      onClick={() => {
                        const container = document.querySelector(`.${styles.projectCardsContainer}`);
                        if (container) (container as HTMLElement).scrollBy({ left: 260, behavior: "smooth" });
                      }}
                    />
                  </Box>
                </>
              )}

              {(service.subDescription || service.button) && (
                <Box className={styles.buttonContainer}>
                  {service.subDescription && (
                    <p className={styles.subDescription}>{service.subDescription}</p>
                  )}
                  {service.button && (
                    <Link className={styles.buttonLink} href={service.button.link? `${service.button.link}?service=${encodeURIComponent(service.title)}`: "#"}>
                      <Button variant="contained" className={styles.innerButton}>
                        {service.button.text}
                      </Button>
                    </Link>
                  )}
                </Box>
              )}
            </ExpandableCard>
          );
        })}
      </Box>
    </Container>
  );
};

export default Services;
