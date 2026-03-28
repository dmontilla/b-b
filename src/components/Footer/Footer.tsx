"use client";
import Link from "next/link";
import footer from "@/lang/footer.json";
import { useLang } from "@/contexts/LangContext";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

// Inline brand SVGs (lucide-react v1.x does not ship social brand icons)
const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const Footer = () => {
  const lang = useLang();
  const footerData = footer[lang]?.footer;

  const taglines: Record<string, string> = {
    es: "Soluciones logísticas globales con precisión, compromiso y energía. Presentes en toda América Latina.",
    en: "Global logistics solutions with precision, commitment and energy. Present throughout Latin America.",
    por: "Soluções logísticas globais com precisão, compromisso e energia. Presentes em toda a América Latina.",
  };

  const navTitle: Record<string, string> = {
    es: "Navegación",
    en: "Navigation",
    por: "Navegação",
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1 flex flex-col gap-6">
            <Link href={`/${lang}`}>
              <div className="relative w-36 h-12">
                <Image
                  src="/LOGO_30_ANIV.webp"
                  alt="B&B Global"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              {taglines[lang] ?? taglines.es}
            </p>
            <div className="flex gap-4 items-center">
              <Link
                href="https://www.linkedin.com/company/bybglobal/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-slate-400 hover:text-primary-container transition-colors"
              >
                <LinkedinIcon />
              </Link>
              <Link
                href="https://youtube.com/@bybglobalcorp"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-slate-400 hover:text-primary-container transition-colors"
              >
                <YoutubeIcon />
              </Link>
              <Link
                href="https://www.facebook.com/bybglobalcorp"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-slate-400 hover:text-primary-container transition-colors"
              >
                <FacebookIcon />
              </Link>
              <Link
                href="https://twitter.com/byb_global"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-slate-400 hover:text-primary-container transition-colors"
              >
                <TwitterIcon />
              </Link>
              <Link
                href="https://www.instagram.com/byb_global"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-slate-400 hover:text-primary-container transition-colors"
              >
                <InstagramIcon />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
              {navTitle[lang] ?? navTitle.es}
            </span>
            <div className="flex flex-col gap-3">
              {footerData?.links?.map((item, index) => {
                if (!item.link)
                  return (
                    <span key={index} className="text-sm font-semibold text-slate-800">
                      {item.label}
                    </span>
                  );
                return (
                  <Link
                    key={index}
                    href={item.link}
                    className="text-sm font-semibold text-slate-600 hover:text-primary-container transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Contact */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
              {footerData?.contact?.title ?? "Contacto"}
            </span>
            <div className="flex flex-col gap-4">
              {footerData?.contact?.contact?.map((item, index) => (
                <div key={index} className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    {item.label === "Teléfono" || item.label === "Phone" || item.label === "Telefone"
                      ? <Phone size={12} className="text-slate-400" />
                      : <MapPin size={12} className="text-slate-400" />}
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-slate-700 pl-4">
                    {item.content}
                  </span>
                </div>
              ))}
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5">
                  <Mail size={12} className="text-slate-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </span>
                </div>
                <Link
                  href="mailto:info@bybglobalcorp.com"
                  className="text-sm font-semibold text-slate-700 hover:text-primary-container transition-colors pl-4"
                >
                  {footerData?.contact?.email ?? "info@bybglobalcorp.com"}
                </Link>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
              Legal
            </span>
            <div className="flex flex-col gap-3">
              <Link
                href="http://qr.afip.gob.ar/?qr=8Nu79WMSN4AKF99eZg11Hw,,"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block opacity-70 hover:opacity-100 transition-opacity"
              >
                <Image src="/afip.jpg" alt="Afip" width={36} height={50} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-sm text-slate-400 font-medium">{footerData?.copy}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
