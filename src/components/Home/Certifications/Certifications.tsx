"use client";
import { Box, Button, Container } from "@mui/material";
import styles from "./Certifications.module.css";
import Link from "next/link";
import { CERTS, VIDEO } from "@/utils/home";
import Divider from "./Divider";
import { useState } from "react";
import Play from "@/components/icons/Play";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

/** ===== Tipos mínimos para tipar el acceso al JSON sin usar `any` ===== */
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

type HomeLangNode = {
  certifications?: HomeCertifications;
};

type HomeJson = Record<LangKey, HomeLangNode>;

/** Type guard del idioma (evita `as any`) */
const isLangKey = (x: unknown): x is LangKey =>
  x === "es" || x === "en" || x === "por";

const Certifications = () => {
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Idioma normalizado desde el contexto
  const langRaw = useLang();
  const lang: LangKey = isLangKey(langRaw) ? langRaw : "es";

  // Nodo del JSON (solo lo que necesitamos)
  const node =
    (home as unknown as HomeJson)[lang]?.certifications;

  // Lecturas seguras (si falta algo en el JSON, no rompe)
  const content = node?.content; // { title1, title2, button1, ... }
  const certs = Array.isArray(node?.certs) ? node!.certs : [];

  // Si no hay `content`, no renderizamos la sección (o podrías retornar algún placeholder)
  if (!content) {
    return null;
  }

  return (
    <Container>
      <Box className={styles.background}>
        <Box className={styles.container}>
          {/* Título principal */}
          <h2 className={styles.title}>{content.title1 ?? ""}</h2>

          {/* Grid de certificaciones (descripciones alineadas por índice con CERTS) */}
          <Box className={styles.certifications}>
            {CERTS?.map(({ ImageSvg }, index) => (
              <Box key={index} className={styles.certification}>
                <ImageSvg className={styles.certificationImage} />
                <p className={styles.certificationTitle}>
                  {certs?.[index]?.description ?? ""}
                </p>
              </Box>
            ))}
          </Box>

          {/* Botón 1 */}
          <Link href={content.button1Link ?? "#"}>
            <Button variant="contained" color="primary" className={styles.button}>
              {content.button1 ?? ""}
            </Button>
          </Link>

          <Divider />

          {/* Video */}
          {!videoPlaying ? (
            <Box
              className={styles.videoPlaceholder}
              onClick={() => setVideoPlaying(true)}
            >
              <Play />
            </Box>
          ) : (
            <iframe
              style={{ width: "100%", height: "382px" }}
              src={VIDEO}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          )}

          <Divider />

          {/* Sección Compliance */}
          <Box className={styles.compliance}>
            <h2>{content.title2 ?? ""}</h2>
            <p
              dangerouslySetInnerHTML={{
                __html: content.textHTML ?? "",
              }}
            />
            <Link
              href={content.button2Link ?? "#"}
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              <Button variant="contained" color="primary" className={styles.button}>
                {content.button2 ?? ""}
              </Button>
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Certifications;
