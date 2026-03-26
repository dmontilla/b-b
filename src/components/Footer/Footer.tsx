"use client";
import { Box, Container } from "@mui/material";
import styles from "./Footer.module.css";
import Link from "next/link";
import Email from "../icons/Email";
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

  return (
    <Container className={styles.footerContainer}>
      <footer className={styles.footer}>
        <Box className={styles.footerTop}>
          <Box className={styles.footerLinks}>
            <Box className={styles.verticalDivider} sx={{ height: 170 }} />
            <Box>
              {footerData?.links?.map((item, index) => {
                if (!item.link) {
                  return (
                    <h3 key={index} className={styles.footerLink}>
                      {item.label}
                    </h3>
                  );
                }

                return (
                  <Link key={index} href={item.link}>
                    <h3 className={styles.footerLink}>{item.label}</h3>
                  </Link>
                );})
              }
            </Box>
          </Box>
          <Box className={styles.footerContact}>
            <Box className={styles.verticalDivider} sx={{ height: 147 }} />
            <Box className={styles.footerContactInfo}>
              <h3 className={styles.footerContactTitle}>
                {footerData?.contact?.title}
              </h3>
              {footerData?.contact?.contact?.map((item, index) => (
                <Box key={index} className={styles.footerContactItem}>
                  <h4 className={styles.footerContactSubtitle}>{item.label}</h4>
                  <p className={styles.footerContactText}>{item.content}</p>
                </Box>
              ))}
              <Link
                href={"mailto:info@bybglobalcorp.com"}
                className={styles.footerContactEmail}
              >
                <Email />
                <p className={styles.contactEmail}>
                  {footerData?.contact?.email}
                </p>
              </Link>
            </Box>
          </Box>
          <Box className={styles.footerContact}>
            <Box className={styles.verticalDivider} sx={{ height: 147 }} />
            <Box
              className={styles.footerContactInfo}
              sx={{ justifyContent: "center" }}
            >
              <h3 className={styles.footerContactTitle}>#HEREANDEVERYWHERE</h3>
              <Box className={styles.footerSocials}>
                <Link
                  href={"https://www.linkedin.com/company/bybglobal/"}
                  className={styles.footerSocialIcon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <LinkedIn className={styles.footerSocialIcon} />
                </Link>
                <Link
                  href={"https://youtube.com/@bybglobalcorp"}
                  className={styles.footerSocialIcon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <YouTube
                    className={styles.footerSocialIcon}
                    sx={{
                      fill: "#fff",
                      opacity: 0.7,
                    }}
                  />
                </Link>
                <Link
                  href={"https://www.facebook.com/bybglobalcorp"}
                  className={styles.footerSocialIcon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <Facebook className={styles.footerSocialIcon} />
                </Link>
                <Link
                  href={"https://twitter.com/byb_global"}
                  className={styles.footerSocialIcon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <X className={styles.footerSocialIcon} />
                </Link>
                <Link
                  href={"https://www.instagram.com/byb_global"}
                  className={styles.footerSocialIcon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <Instagram className={styles.footerSocialIcon} />
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className={styles.footerBottom}>
          <Box className={styles.footerContent}>
            <Box className={styles.footerLegalContainer}>
              <Box
                className={styles.bottomDivider + " " + styles.mobileHidden}
              />
              <Box
                className={styles.bottomDivider + " " + styles.desktopHidden}
              />
              <Link
                href={"http://qr.afip.gob.ar/?qr=8Nu79WMSN4AKF99eZg11Hw,,"}
                className={styles.footerLegal}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                <Image
                  src="/afip.jpg"
                  alt="Afip"
                  width={60}
                  height={82}
                  className={styles.footerLegalImage}
                />
              </Link>
            </Box>
            <p className={styles.footerCopy}>{footerData?.copy}</p>
          </Box>
        </Box>
      </footer>
    </Container>
  );
};

export default Footer;
