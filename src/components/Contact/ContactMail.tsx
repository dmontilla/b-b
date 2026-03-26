"use client";
import { Box } from "@mui/material";
import styles from "./ContactMail.module.css";
import { useLang } from "@/contexts/LangContext";

const content = {
  es: {
    title: "¿Necesitás más información?",
    text: "Si tenés consultas sobre nuestros servicios de logística, aduana o comercio exterior, no dudes en contactarnos. Nuestro equipo está listo para ayudarte.",
    cta: "Escribinos a",
    note: "Te responderemos a la brevedad.",
  },
  en: {
    title: "Need more information?",
    text: "If you have questions about our logistics, customs, or foreign trade services, feel free to reach out. Our team is ready to help you.",
    cta: "Write to us at",
    note: "We will get back to you shortly.",
  },
  por: {
    title: "Precisa de mais informações?",
    text: "Se você tem dúvidas sobre nossos serviços de logística, alfândega ou comércio exterior, não hesite em nos contatar. Nossa equipe está pronta para ajudá-lo.",
    cta: "Escreva para",
    note: "Responderemos em breve.",
  },
};

const EMAIL = "info@bybglobalcorp.com";

const ContactMail = () => {
  const lang = useLang();
  const data = content[lang];

  return (
    <Box className={styles.container}>
      <Box className={styles.card}>
        <h2 className={styles.title}>{data.title}</h2>
        <p className={styles.text}>{data.text}</p>
        <Box className={styles.emailRow}>
          <span className={styles.cta}>{data.cta}</span>
          <a href={`mailto:${EMAIL}`} className={styles.email}>
            {EMAIL}
          </a>
        </Box>
        <p className={styles.note}>{data.note}</p>
      </Box>
    </Box>
  );
};

export default ContactMail;
