"use client";
import { useEffect, useRef, useState } from "react";
import { Box, Button } from "@mui/material";
import Image from "next/image";
import styles from "./JoinTheTeam.module.css";
import Link from "next/link";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

const JoinTheTeam = () => {
  const lang = useLang();
  const joinTheTeam = home[lang]?.joinTheTeam;

  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 } // Trigger when 20% is visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  return (
    <Box className={styles.container} ref={containerRef}>
      <Image
        src="/TeamWork.webp"
        alt="Team High Five"
        width={1000}
        height={1000}
        className={`${styles.image} ${hasAnimated ? styles.fadeInLeft : ""}`}
      />
      <Box
        className={`${styles.joinTheTeam} ${
          hasAnimated ? styles.fadeInRight : ""
        }`}
      >
        <Box>
          <h2 className={styles.title}>{joinTheTeam.title}</h2>
          <p className={styles.description}>
            {joinTheTeam.content}
            <Link href="mailto:empleos@bybglobalcorp.com">
              {joinTheTeam.email}
            </Link>
          </p>
        </Box>
        <Box className={styles.buttonContainer}>
          <Link
            href="https://www.halaxia.com/empresa/bb-global"
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            <Button
              variant="contained"
              color="secondary"
              className={styles.button}
            >
              {joinTheTeam.button}
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default JoinTheTeam;
