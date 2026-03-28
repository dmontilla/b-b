"use client";
import { Mail, Phone, Clock } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const content = {
  es: {
    title: "¿Necesitás más información?",
    subtitle:
      "Si tenés consultas sobre nuestros servicios de logística, aduana o comercio exterior, no dudes en contactarnos. Nuestro equipo está listo para ayudarte.",
    emailLabel: "Correo electrónico",
    phoneLabel: "Teléfono",
    hoursLabel: "Horario de atención",
    hours: "Lunes a viernes, 9:00 – 18:00 hs (GMT-3)",
    howToTitle: "¿Cómo contactarnos?",
    steps: [
      "Escribinos a nuestro correo o llamanos directamente.",
      "Un especialista te responderá a la brevedad.",
      "Juntos encontraremos la mejor solución para tu operación.",
    ],
  },
  en: {
    title: "Need more information?",
    subtitle:
      "If you have questions about our logistics, customs, or foreign trade services, feel free to reach out. Our team is ready to help you.",
    emailLabel: "Email address",
    phoneLabel: "Phone",
    hoursLabel: "Business hours",
    hours: "Monday to Friday, 9:00 AM – 6:00 PM (GMT-3)",
    howToTitle: "How to contact us?",
    steps: [
      "Write to our email or call us directly.",
      "A specialist will get back to you shortly.",
      "Together we will find the best solution for your operation.",
    ],
  },
  por: {
    title: "Precisa de mais informações?",
    subtitle:
      "Se você tem dúvidas sobre nossos serviços de logística, alfândega ou comércio exterior, não hesite em nos contatar. Nossa equipe está pronta para ajudá-lo.",
    emailLabel: "E-mail",
    phoneLabel: "Telefone",
    hoursLabel: "Horário de atendimento",
    hours: "Segunda a sexta, das 9h às 18h (GMT-3)",
    howToTitle: "Como nos contatar?",
    steps: [
      "Escreva para nosso e-mail ou ligue diretamente.",
      "Um especialista responderá em breve.",
      "Juntos encontraremos a melhor solução para sua operação.",
    ],
  },
};

const EMAIL = "info@bybglobalcorp.com";
const PHONE = "+54 9 11 4103-4200";
const PHONE_HREF = "tel:+5491141034200";

const ContactMail = () => {
  const lang = useLang() as "es" | "en" | "por";
  const data = content[lang] ?? content.es;

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero */}
      <div className="bg-primary-container py-20 px-8 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
          {data.title}
        </h1>
        <p className="font-body text-on-primary-container text-lg max-w-2xl mx-auto">
          {data.subtitle}
        </p>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact info card */}
          <div className="bg-surface-container-lowest rounded-2xl p-10 shadow-ambient flex flex-col gap-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <Mail className="text-secondary-fixed mt-1 shrink-0" size={22} />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  {data.emailLabel}
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-headline font-bold text-lg text-on-surface hover:text-secondary-fixed transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-surface-container" />

            {/* Phone */}
            <div className="flex items-start gap-4">
              <Phone className="text-secondary-fixed mt-1 shrink-0" size={22} />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  {data.phoneLabel}
                </span>
                <a
                  href={PHONE_HREF}
                  className="font-headline font-bold text-lg text-on-surface hover:text-secondary-fixed transition-colors"
                >
                  {PHONE}
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-surface-container" />

            {/* Hours */}
            <div className="flex items-start gap-4">
              <Clock className="text-secondary-fixed mt-1 shrink-0" size={22} />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  {data.hoursLabel}
                </span>
                <p className="font-body text-on-surface-variant text-sm">
                  {data.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Steps card */}
          <div className="bg-primary-container rounded-2xl p-10 flex flex-col gap-8">
            <h2 className="font-headline font-bold text-xl text-white">
              {data.howToTitle}
            </h2>
            <ol className="flex flex-col gap-6 list-none p-0 m-0">
              {data.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="font-headline font-bold text-2xl text-secondary-fixed shrink-0 min-w-[36px] pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-body text-on-primary-container text-sm leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMail;
