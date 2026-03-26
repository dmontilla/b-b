"use client";
import { Box, Button, Container, useMediaQuery, useTheme } from "@mui/material";
import dynamic from "next/dynamic";
import locations from "@/lang/locations.json";
import { useLang } from "@/contexts/LangContext";
import styles from "./Locations.module.css";
import ExpandableCard from "../ExpandableCard/ExpandableCard";
import React, { useState, useEffect } from "react";
import LinkArrow from "../icons/LinkArrow";
import Link from "next/link";
import LocationMarker from "../icons/LocationMarker";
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
  location: string | string[];       // <- clave para evitar el 'never'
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
  //const content = (locations as unknown as LocationsSchema)[lang];
  const { title, cardsContent } = (locations as unknown as LocationsSchema)[lang];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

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
    <Container className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      <Map />
      
     {/* <div className={styles.mapContainer}> 
    </div>*/}
    
      <Box className={styles.locationsContainer}>
        {cardsContent.map((location, index) => (
          <ExpandableCard
            key={index}
            id={location.id}
            className={styles.expandableCard}
            backgroundImage={location.background}
            title={location.title}
            hideTitleOnExpand
            expanded={expandedCards.includes(location.id)}
            onOpen={() => handleCardToggle(location.id)}
            onClose={() => handleCardToggle(location.id)}
          >
            {/* Header con título y dirección */}
            <Box className={styles.header}>
              {location.titleLink && (
                <Link href={location.titleLink} className={styles.headerTitle}>
                  {location.title} <LinkArrow className={styles.linkArrow} />
                </Link>
              )}

              <Box
                className={styles.location}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "50px",
                }}
              >
                {Array.isArray(location.location) ? (
                  location.location.map((loc, i) => (
                    <p key={`${location.id}-${i}`}>
                      <LocationMarker className={styles.marker} />
                      {loc}
                    </p>
                  ))
                ) : (
                  <p>
                    <LocationMarker className={styles.marker} />
                    {location.location}
                  </p>
                )}
              </Box>
            </Box>

            {/* Tags */}
            <Box className={styles.tagsContainer}>
              {location.bigTags && (
                <>
                  {location.bigTags.map((tag, tagIndex) => (
                    <Box key={tagIndex} className={styles.bigTagContainer}>
                      {tag.item}
                      {tag.subItems && (
                        <>
                          {tag.subItems.map((subItem, subIndex) => (
                            <li key={subIndex} className={styles.subItem}>
                              {subItem}
                            </li>
                          ))}
                        </>
                      )}
                    </Box>
                  ))}
                </>
              )}

              <Box
                className={styles.smallTagsContainer}
                sx={
                  !isMobile && location.bigTags
                    ? { width: "48%", height: "100%" }
                    : { width: "100%" }      // <- corregido
                }
              >
                {location.tags &&
                  location.tags.map((tag, tagIndex) => (
                    <Box
                      key={tagIndex}
                      className={styles.tagContainer}
                      sx={
                        !isMobile && location.bigTags
                          ? { width: "48%", minHeight: "91.5px" }
                          : { width: "100%" }  // <- corregido
                      }
                    >
                      {tag.item}
                      {tag.subItems && (
                        <ul>
                          {tag.subItems.map((subItem, subIndex) => (
                            <li key={subIndex} className={styles.subItem}>
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      )}
                    </Box>
                  ))}
              </Box>
            </Box>

            {/* Botón de contacto */}
            <Link
              href={`mailto:${location.email}`}
              className={styles.contactButtonContainer}
            >
              <Button variant="contained" className={styles.contactButton}>
                {location.contactButton}
              </Button>
            </Link>
          </ExpandableCard>
        ))}
      </Box>
    </Container>
  );
};

export default Locations;
