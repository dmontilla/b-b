"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./JoinTheTeam.module.css";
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
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className={styles.section}>
      <div className={styles.inner} ref={containerRef}>
        <div className={styles.ctaBlock}>
          <div className={styles.decorCircle1} />
          <div className={styles.decorCircle2} />
          <div className={styles.content}>
            <h2 className={styles.title}>{joinTheTeam?.title}</h2>
            <p className={styles.description}>
              {joinTheTeam?.content}
              {joinTheTeam?.email && (
                <Link
                  href={`mailto:${joinTheTeam.email}`}
                  className={styles.emailLink}
                >
                  {joinTheTeam.email}
                </Link>
              )}
            </p>
            <Link
              href="https://www.halaxia.com/empresa/bb-global"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className={styles.ctaButton}
            >
              {joinTheTeam?.button ?? "¡Quiero saber más!"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinTheTeam;
