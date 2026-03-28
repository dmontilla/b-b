"use client";
import styles from "./Certifications.module.css";
import Link from "next/link";
import { CERTS, VIDEO } from "@/utils/home";
import { useState } from "react";
import Play from "@/components/icons/Play";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

type LangKey = "es" | "en" | "por";
type HomeCertContent = {
  title1?: string;
  title2?: string;
  button1?: string;
  button1Link?: string;
  textHTML?: string;
  button2?: string;
  button2Link?: string;
};
type HomeCertifications = {
  content?: HomeCertContent;
  certs?: Array<{ description?: string }>;
};
type HomeLangNode = { certifications?: HomeCertifications };
type HomeJson = Record<LangKey, HomeLangNode>;
const isLangKey = (x: unknown): x is LangKey =>
  x === "es" || x === "en" || x === "por";

const Certifications = () => {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const langRaw = useLang();
  const lang: LangKey = isLangKey(langRaw) ? langRaw : "es";
  const node = (home as unknown as HomeJson)[lang]?.certifications;
  const content = node?.content;
  const certs = Array.isArray(node?.certs) ? node!.certs : [];

  if (!content) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>Calidad & Confianza</span>
          <h2 className={styles.title}>{content.title1 ?? ""}</h2>
        </div>

        <div className={styles.certsGrid}>
          {CERTS?.map(({ ImageSvg }, index) => (
            <div key={index} className={styles.certCard}>
              <ImageSvg className={styles.certIcon} />
              <p className={styles.certName}>{certs?.[index]?.description ?? ""}</p>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href={content.button1Link ?? "#"} className={styles.btnPrimary}>
            {content.button1 ?? ""}
          </Link>
        </div>

        <div className={styles.videoSection}>
          {!videoPlaying ? (
            <div
              className={styles.videoPlaceholder}
              onClick={() => setVideoPlaying(true)}
            >
              <Play />
            </div>
          ) : (
            <iframe
              className={styles.videoIframe}
              src={VIDEO}
              title="B&B Global"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          )}
        </div>

        <div className={styles.complianceCard}>
          <h2 className={styles.complianceTitle}>{content.title2 ?? ""}</h2>
          <p
            className={styles.complianceText}
            dangerouslySetInnerHTML={{ __html: content.textHTML ?? "" }}
          />
          <Link
            href={content.button2Link ?? "#"}
            rel="noopener noreferrer nofollow"
            target="_blank"
            className={styles.btnSecondary}
          >
            {content.button2 ?? ""}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
