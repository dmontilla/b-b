"use client";
import styles from "./ContactCustomer.module.css";
import { useLang } from "@/contexts/LangContext";
import Link from "next/link";

const content: Record<string, {
  badge: string;
  title: string;
  description: string;
  howToTitle: string;
  steps: string[];
  emailLabel: string;
  phoneLabel: string;
  note: string;
}> = {
  es: {
    badge: "Atención al Cliente",
    title: "Hablemos de tu operación",
    description:
      "En B&B Global estamos listos para ayudarte a gestionar tus operaciones de comercio exterior, aduana y logística. Contactanos directamente y uno de nuestros especialistas te dará la atención personalizada que tu empresa necesita.",
    howToTitle: "¿Cómo podemos ayudarte?",
    steps: [
      "Describí tu consulta o necesidad al escribirnos por email o al llamarnos.",
      "Un especialista de nuestro equipo te responderá a la brevedad.",
      "Juntos analizaremos la mejor solución para tu operación.",
    ],
    emailLabel: "Correo electrónico",
    phoneLabel: "Teléfono",
    note: "Nuestro equipo atiende de lunes a viernes de 9:00 a 18:00 hs (GMT-3).",
  },
  en: {
    badge: "Customer Service",
    title: "Let's talk about your operation",
    description:
      "At B&B Global we are ready to help you manage your foreign trade, customs, and logistics operations. Contact us directly and one of our specialists will provide the personalized attention your company needs.",
    howToTitle: "How can we help you?",
    steps: [
      "Describe your inquiry or need when you email or call us.",
      "A specialist from our team will get back to you shortly.",
      "Together we will analyze the best solution for your operation.",
    ],
    emailLabel: "Email address",
    phoneLabel: "Phone",
    note: "Our team is available Monday to Friday, 9:00 AM to 6:00 PM (GMT-3).",
  },
  por: {
    badge: "Atendimento ao Cliente",
    title: "Vamos falar sobre sua operação",
    description:
      "Na B&B Global estamos prontos para ajudá-lo a gerenciar suas operações de comércio exterior, alfândega e logística. Entre em contato diretamente e um de nossos especialistas lhe dará a atenção personalizada que sua empresa precisa.",
    howToTitle: "Como podemos ajudá-lo?",
    steps: [
      "Descreva sua consulta ou necessidade ao nos enviar um e-mail ou ligar.",
      "Um especialista da nossa equipe responderá em breve.",
      "Juntos analisaremos a melhor solução para sua operação.",
    ],
    emailLabel: "E-mail",
    phoneLabel: "Telefone",
    note: "Nossa equipe atende de segunda a sexta, das 9h às 18h (GMT-3).",
  },
};

const EMAIL = "info@bybglobalcorp.com";
const PHONE = "+54 9 11 4103-4200";
const PHONE_HREF = "tel:+5491141034200";

const ContactCustomer = () => {
  const lang = useLang() as "es" | "en" | "por";
  const data = content[lang] ?? content.es;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <span className={styles.badge}>{data.badge}</span>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.description}>{data.description}</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.contactBlock}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>{data.emailLabel}</span>
              <Link href={`mailto:${EMAIL}`} className={styles.contactValue}>
                {EMAIL}
              </Link>
            </div>
            <div className={styles.divider} />
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>{data.phoneLabel}</span>
              <Link href={PHONE_HREF} className={styles.contactValue}>
                {PHONE}
              </Link>
            </div>
            <p className={styles.note}>{data.note}</p>
          </div>

          <div className={styles.stepsBlock}>
            <h2 className={styles.stepsTitle}>{data.howToTitle}</h2>
            <ol className={styles.stepsList}>
              {data.steps.map((step, i) => (
                <li key={i} className={styles.stepItem}>
                  <span className={styles.stepNumber}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.stepText}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCustomer;
