"use client";
import styles from "./Footer.module.css";
import Link from "next/link";
import Instagram from "../icons/social/Instagram";
import X from "../icons/social/X";
import LinkedIn from "../icons/social/LinkedIn";
import Facebook from "../icons/social/Facebook";
import footer from "@/lang/footer.json";
import { useLang } from "@/contexts/LangContext";
import { YouTube } from "@mui/icons-material";
import Image from "next/image";

const Footer = () => {
  const lang = useLang();
  const footerData = footer[lang]?.footer;

  const taglines: Record<string, string> = {
    es: "Soluciones logísticas globales con precisión, compromiso y energía. Presentes en toda América Latina.",
    en: "Global logistics solutions with precision, commitment and energy. Present throughout Latin America.",
    por: "Soluções logísticas globais com precisão, compromisso e energia. Presentes em toda a América Latina.",
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href={`/${lang}`}>
              <div className={styles.logoWrap}>
                <Image
                  src="/LOGO_30_ANIV.webp"
                  alt="B&B Global"
                  fill
                  className={styles.logoImg}
                />
              </div>
            </Link>
            <p className={styles.tagline}>{taglines[lang] ?? taglines.es}</p>
            <div className={styles.socials}>
              <Link
                href="https://www.linkedin.com/company/bybglobal/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={styles.socialLink}
              >
                <LinkedIn className={styles.socialIcon} />
              </Link>
              <Link
                href="https://youtube.com/@bybglobalcorp"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={styles.socialLink}
              >
                <YouTube sx={{ fontSize: 20, color: "inherit" }} />
              </Link>
              <Link
                href="https://www.facebook.com/bybglobalcorp"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={styles.socialLink}
              >
                <Facebook className={styles.socialIcon} />
              </Link>
              <Link
                href="https://twitter.com/byb_global"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={styles.socialLink}
              >
                <X className={styles.socialIcon} />
              </Link>
              <Link
                href="https://www.instagram.com/byb_global"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={styles.socialLink}
              >
                <Instagram className={styles.socialIcon} />
              </Link>
            </div>
          </div>

          <div>
            <span className={styles.columnTitle}>
              {lang === "es" ? "Navegación" : lang === "en" ? "Navigation" : "Navegação"}
            </span>
            <div className={styles.links}>
              {footerData?.links?.map((item, index) => {
                if (!item.link)
                  return (
                    <span key={index} className={styles.navLink}>
                      {item.label}
                    </span>
                  );
                return (
                  <Link key={index} href={item.link} className={styles.navLink}>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <span className={styles.columnTitle}>
              {footerData?.contact?.title ?? "Contacto"}
            </span>
            <div className={styles.links}>
              {footerData?.contact?.contact?.map((item, index) => (
                <div key={index} className={styles.contactItem}>
                  <span className={styles.contactLabel}>{item.label}</span>
                  <span className={styles.contactValue}>{item.content}</span>
                </div>
              ))}
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>Email</span>
                <Link
                  href="mailto:info@bybglobalcorp.com"
                  className={styles.contactValue}
                >
                  {footerData?.contact?.email ?? "info@bybglobalcorp.com"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>{footerData?.copy}</p>
          <Link
            href="http://qr.afip.gob.ar/?qr=8Nu79WMSN4AKF99eZg11Hw,,"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className={styles.legalBadge}
          >
            <Image src="/afip.jpg" alt="Afip" width={36} height={50} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
