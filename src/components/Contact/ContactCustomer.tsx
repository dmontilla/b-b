"use client";
import { useLang } from "@/contexts/LangContext";
import Link from "next/link";
import { Mail, Phone, Clock } from "lucide-react";

const content: Record<
  string,
  {
    badge: string;
    title: string;
    description: string;
    howToTitle: string;
    steps: string[];
    emailLabel: string;
    phoneLabel: string;
    note: string;
  }
> = {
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
    <div className="min-h-screen bg-surface">
      {/* Hero */}
      <div className="bg-primary-container py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-fixed bg-white/10 border border-secondary-fixed/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed shrink-0" />
            {data.badge}
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
            {data.title}
          </h1>
          <p className="font-body text-on-primary-container text-lg max-w-2xl">
            {data.description}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact block */}
          <div className="bg-surface-container-lowest rounded-2xl p-10 shadow-ambient flex flex-col gap-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <Mail className="text-secondary-fixed mt-1 shrink-0" size={22} />
              <div className="flex flex-col gap-1">
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {data.emailLabel}
                </span>
                <Link
                  href={`mailto:${EMAIL}`}
                  className="font-headline font-bold text-lg text-on-surface hover:text-secondary-fixed transition-colors no-underline"
                >
                  {EMAIL}
                </Link>
              </div>
            </div>

            <div className="h-px bg-surface-container" />

            {/* Phone */}
            <div className="flex items-start gap-4">
              <Phone className="text-secondary-fixed mt-1 shrink-0" size={22} />
              <div className="flex flex-col gap-1">
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {data.phoneLabel}
                </span>
                <Link
                  href={PHONE_HREF}
                  className="font-headline font-bold text-lg text-on-surface hover:text-secondary-fixed transition-colors no-underline"
                >
                  {PHONE}
                </Link>
              </div>
            </div>

            <div className="h-px bg-surface-container" />

            {/* Hours note */}
            <div className="flex items-start gap-4">
              <Clock className="text-on-surface-variant mt-0.5 shrink-0" size={18} />
              <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                {data.note}
              </p>
            </div>
          </div>

          {/* Steps block */}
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

export default ContactCustomer;
