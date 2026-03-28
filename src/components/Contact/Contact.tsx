"use client";
import contact from "@/lang/contact.json";
import { useLang } from "@/contexts/LangContext";
import Link from "next/link";
import { CheckCircle2, Users } from "lucide-react";

const Contact = () => {
  const lang = useLang() as "es" | "en" | "por";
  const data = contact[lang];

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero */}
      <div className="bg-primary-container py-20 px-8 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-fixed bg-white/10 border border-secondary-fixed/30 rounded-full px-4 py-1.5 mb-6">
          <Users size={14} />
          B&amp;B Global
        </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
          {data?.cta.title}
        </h1>
        <p className="font-body text-on-primary-container text-lg max-w-2xl mx-auto">
          {data?.cta.text}{" "}
          <a
            href={`mailto:${data?.cta.email}`}
            className="text-secondary-fixed underline font-semibold"
          >
            {data?.cta.email}
          </a>
        </p>
      </div>

      {/* Benefits section */}
      <div className="max-w-4xl mx-auto px-8 py-16">
        <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">
          {data?.form.benefitsTitle}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-8">
          {data?.form.benefits.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface-container-low rounded-xl px-4 py-3 text-sm font-medium text-on-surface flex items-center gap-2"
            >
              <CheckCircle2
                size={16}
                className="text-secondary-fixed shrink-0"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* CTA card */}
        <div className="bg-primary-container rounded-2xl p-12 mt-8 flex flex-col items-center text-center gap-6">
          <h3 className="font-headline text-3xl font-bold text-white">
            {data?.cta.title}
          </h3>
          <p className="font-body text-on-primary-container text-base max-w-xl">
            {data?.cta.text}{" "}
            <a
              href={`mailto:${data?.cta.email}`}
              className="text-secondary-fixed underline font-semibold"
            >
              {data?.cta.email}
            </a>
          </p>
          <Link
            href="https://www.halaxia.com/empresa/bb-global"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="bg-secondary-fixed text-on-secondary-fixed rounded-full px-8 py-4 font-bold hover:brightness-95 transition"
          >
            {data?.cta.button2}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Contact;
