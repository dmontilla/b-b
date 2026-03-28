import styles from "./ValueStatement.module.css";
import { Box } from "@mui/material";
import BBGlobalLogoAlt from "@/components/icons/BBGlobal-logo-alt";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

const ValueStatement = () => {
  const lang = useLang();
  const valueStatement = home[lang]?.valueStatement;

  if (!valueStatement || !valueStatement.content) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.quote}>"{valueStatement.content}"</p>
        <Box className={styles.logoWrap}>
          <BBGlobalLogoAlt width={200} height={38} />
        </Box>
      </div>
    </section>
  );
};

export default ValueStatement;
