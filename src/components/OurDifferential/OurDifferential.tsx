"use client";
import { useLang } from "@/contexts/LangContext";
import { Button, Box, useTheme, useMediaQuery, Container } from "@mui/material";
import styles from "./OurDifferential.module.css";
import differential from "@/lang/our-differential.json";
import { useState } from "react";
import { ExpandMore } from "@mui/icons-material";
import { CERTS } from "@/utils/home";
import Image from "next/image";
import Link from "next/link";

const OurDifferential = () => {
  const lang = useLang();
  const content = differential[lang];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [expandedCerts, setExpandedCerts] = useState<boolean[]>(
    Array(content.certifications.items.length).fill(false)
  );

  const [expandedInfra, setExpandedInfra] = useState<boolean[]>(
    Array(content.infrastructure.cards.length).fill(false)
  );

  const handleExpandClick = (index: number) => {
    setExpandedCerts((prev) =>
      prev.map((val, i) => (i === index ? !val : val))
    );
  };

  const handleInfraExpandClick = (index: number) => {
    setExpandedInfra((prev) =>
      prev.map((val, i) => (i === index ? !val : val))
    );
  };

  const ImageSvg = ({ index }: { index: number }) => {
    const cert = CERTS[index];
    if (!cert) return null;

    const SvgComponent = cert.ImageSvg;
    return <SvgComponent className={styles.certImage} />;
  };

  return (
    <Box overflow={"hidden"}>
      <Container className={styles.container}>
        <Box className={styles.certsSection}>
          <h4 className={styles.certsTitle}>{content.certifications.title}</h4>
          <Box className={styles.certCards}>
            {content.certifications.items.map((item, index) => (
              <Box
                key={index}
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"space-between"}
                alignItems={"center"}
                gap={3}
              >
                <Box
                  className={styles.certCard}
                  position={"relative"}
                  height={
                    expandedCerts[index]
                      ? "310px"
                      : isMobile
                      ? "256px"
                      : "206px"
                  }
                >
                  <Box
                    className={styles.expandButton}
                    onClick={() => handleExpandClick(index)}
                  >
                    {expandedCerts[index] ? item.buttonMenos : item.buttonMas}
                    <ExpandMore
                      sx={{
                        width: "30px !important",
                        transform: expandedCerts[index]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                        color: "#91FFCB",
                      }}
                    />
                  </Box>
                  <ImageSvg index={index} />
                  <h6 className={styles.certTitle}>{item.title}</h6>
                  <p className={styles.certSubtitle}>{item.subtitle}</p>
                  <p
                    style={{
                      display: expandedCerts[index] ? "block" : "none",
                    }}
                    className={styles.certContent}
                  >
                    {item.content}
                  </p>
                </Box>
                <Link
                  href={item.file}
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                  className={styles.certButton}
                >
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#b3f3d5",
                      color: "#082D5B",
                      fontWeight: "bolder" 
                    }} 
                  >
                    {item.seeCert}
                  </Button>
                </Link>
              </Box>
            ))}
          </Box>
        </Box>

        <Box className={styles.infraestructureSection}>
          <Box className={styles.infraPseudo} />
          <Box className={styles.infraHeader}>
            <h4 className={styles.infraTitle}>
              {content.infrastructure.title}
            </h4>
          </Box>

          <Box className={styles.infrastructureCards}>
            {content.infrastructure.cards.map((card, index) => (
              <Box
                key={index}
                className={styles.infraCard}
                position={"relative"}
                maxHeight={
                  expandedInfra[index] ? "440px" : isMobile ? "256px" : "220px"
                }
              >
                <Box
                  className={styles.infraExpandButton}
                  onClick={() => handleInfraExpandClick(index)}
                >
                  {expandedInfra[index] ? card.buttonMenos : card.buttonMas}
                  <ExpandMore
                    sx={{
                      width: "30px !important",
                      transform: expandedInfra[index]
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                      color: "#082D5B",
                    }}
                  />
                </Box>
                <Image
                  src={index === 0 ? "/Disaster.webp" : "/Support.webp"}
                  alt={card.title}
                  width={90}
                  height={90}
                />
                <h6 className={styles.infraCardTitle}>{card.title}</h6>
                <p className={styles.infraCardText}>{card.text}</p>
              </Box>
            ))}
          </Box>
          <Box className={styles.subInfo}>
            <Box className={styles.subInfoBox1Container}>
              <Box className={styles.subInfoBox1}>
                <p>{content.infrastructure.datacenters.title}</p>
                <ul className={styles.list}>
                  {content.infrastructure.datacenters.items.map((dc, idx) => (
                    <li key={idx}>{dc}</li>
                  ))}
                </ul>
              </Box>
            </Box>
            <Box className={styles.subInfoBox2Container}>
              <Box className={styles.subInfoBox2}>
                <p>{content.infrastructure.systems.title}</p>
                <ul className={styles.list}>
                  {content.infrastructure.systems.items.map(
                    (sys: string, idx: number) => (
                      <li key={idx}>{sys}</li>
                    )
                  )}
                </ul>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className={styles.feedbackSection}>
          <Box
            display={"flex"}
            flexDirection={"column"}
            alignItems={"center"}
            gap={2}
          >
            <h6>{content.feedback.title}</h6>
            <p>{content.feedback.text}</p>
          </Box>
          <Link
            href={content.feedback.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            <Button variant="contained" className={styles.ctaButton}>
              {content.feedback.button}
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default OurDifferential;
