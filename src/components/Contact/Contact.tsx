"use client";
import {
  Box,
  Button,
} from "@mui/material";
import styles from "./Contact.module.css";
import contact from "@/lang/contact.json";
import { useLang } from "@/contexts/LangContext";
import { useEffect } from "react";
import Link from "next/link";

const Contact = () => {
  const lang = useLang();
  const data = contact[lang];

  useEffect(() => {
    const form = document.querySelector("footerTop");
    if (form) {
      form.remove();
    }
    
  }, []);

  return (
    <Box className={styles.container}>

      <Box className={styles.ctaCard}>
        <Box className={styles.benefitsCard}>
          <h6 className={styles.benefitsTitle}>{data?.form.benefitsTitle}</h6>
          <Box className={styles.benefitsItems}>
            {data?.form.benefits.map((item, idx) => (
              <Box key={idx} className={styles.benefitItem}>
                {item}
              </Box>
            ))}
          </Box>
        </Box>
        <Box className={styles.ctaCardRight}>
          <Box className={styles.ctaCardTexts}>
            <h6 className={styles.ctaTitle}>{data?.cta.title}</h6>
            <p className={styles.ctaText}>
              {data?.cta.text}{" "}
              <a
                href={`mailto:${data?.cta.email}`}
                style={{
                  textDecoration: "underline",
                }}
              >
                {data?.cta.email}
              </a>
            </p>
          </Box>

          <Box className={styles.ctaButtonBackground}>
          <Link
            href= {data?.cta.envioMail}
            rel="noopener noreferrer nofollow"
          >
            <Button variant="contained" className={styles.ctaButton}>
              {data?.cta.button1}
            </Button>
          </Link>
          <Link
            href="https://www.halaxia.com/empresa/bb-global"
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            <Button variant="contained" className={styles.ctaButton}>
              {data?.cta.button2}
            </Button>
          </Link>

          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
