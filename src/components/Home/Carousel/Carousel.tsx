"use client";
import React, { useCallback } from "react";
import { EmblaCarouselType } from "embla-carousel";
import { DotButton, useDotButton } from "./CarouselDotButton";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import styles from "./Carousel.module.css";
import Image from "next/image";
import {
  Box,
  Button,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { OPTIONS, SLIDES } from "@/utils/home";
import { useLang } from "@/contexts/LangContext";
import homeJson  from "@/lang/home.json";
import Link from "next/link";

const LOCALES = ["es", "en", "por"] as const;
type Lang = typeof LOCALES[number];
type Slide = { title: string; subtitle?: string; button?: string };
type HomeDict = Record<Lang, { slides?: Slide[] }>;


const Carousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [Autoplay()]);

  //const lang = useLang();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // --- NUEVO: normalizar datos y proteger índices ---
  const home = homeJson as HomeDict;            // ← sin `any`
const langRaw = useLang();
const lang: Lang = (LOCALES as readonly string[]).includes(langRaw) ? (langRaw as Lang) : "es";

const rawTranslations = home[lang]?.slides;   // ← ya está tipado
const slidesTranslationSafe: Slide[] = Array.isArray(rawTranslations) ? rawTranslations : [];
  
/*
const slidesTranslationSafe: Array<{
    title?: string;
    subtitle?: string;
    button?: string;
  }> = Array.isArray(rawTranslations) ? rawTranslations : [];
*/

  const baseSlides = Array.isArray(SLIDES) ? SLIDES : [];
  const total = baseSlides.length || slidesTranslationSafe.length || 1;

  const onNavButtonClick = useCallback((emblaApi: EmblaCarouselType) => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;

    const resetOrStop =
      autoplay.options.stopOnInteraction === false
        ? autoplay.reset
        : autoplay.stop;

    resetOrStop();
  }, []);

  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(
    emblaApi,
    onNavButtonClick
  );

  // índice siempre válido
  const safeIndex = ((selectedIndex % total) + total) % total;

  return (
    <section className={styles.embla}>
      <div className={styles.embla__viewport} ref={emblaRef}>
        <div className={styles.embla__container}>
          {baseSlides.map((slide, index) => (
            <div className={styles.embla__slide} key={index}>
              <div className={styles.embla__slide__number}>
                <Image
                  src={slide.src}
                  alt={`Slide ${index}`}
                  width={10000}
                  height={10000}
                  className={styles.embla__slide__image}
                  style={
                    index === 2 && isMobile
                      ? {
                          objectPosition: "60% 0%",
                          transform: "translateY(10%)",
                          height: "150%",
                          objectFit: "cover",
                        }
                      : index === 2 && !isMobile
                      ? { objectPosition: "50% 0%" }
                      : { objectPosition: "50% 50%" }
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Box
        className={styles.carouselContent}
        sx={
          isMobile && safeIndex === 0
            ? { left: "32px", alignItems: "start" }
            : isMobile && safeIndex === 2
            ? { top: "20px" }
            : {}
        }
      >
        <Typography
          variant="h2"
          component="h2"
          dangerouslySetInnerHTML={{
            __html: slidesTranslationSafe?.[safeIndex]?.title ?? "",
          }}
          sx={{
            color: baseSlides?.[safeIndex]?.textColor ?? "#000",
            textAlign: isMobile && safeIndex === 0 ? "left !important" : "right",
            width:
              isMobile && safeIndex === 3
                ? "100% !important"
                : isMobile
                ? "75%"
                : "auto",
          }}
        />

        <Typography
          variant="h5"
          component="h5"
          gutterBottom
          sx={{
            color: baseSlides?.[safeIndex]?.textColor ?? "#000",
          }}
          dangerouslySetInnerHTML={{
            __html: slidesTranslationSafe?.[safeIndex]?.subtitle ?? "",
          }}
        />

        {!!baseSlides?.[safeIndex]?.innerImg && (
          <Image
            src={baseSlides[safeIndex].innerImg as string}
            alt="Inner Image"
            width={10000}
            height={10000}
            className={styles.embla__slide__image}
          />
        )}

        <Link
          href={
            safeIndex !== 3
              ? `/${lang}${baseSlides?.[safeIndex]?.link ?? "/"}`
              : (baseSlides?.[safeIndex]?.link ?? "/")
          }
        >
          <Button variant="contained" color="secondary" size="large">
            {slidesTranslationSafe?.[safeIndex]?.button ?? "Ver más"}
          </Button>
        </Link>
      </Box>

      <div className={styles.embla__controls}>
        <div className={styles.embla__dots}>
          {scrollSnaps?.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={
                styles.embla__dot +
                (safeIndex === index
                  ? " " + styles["embla__dot--selected"]
                  : "")
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;