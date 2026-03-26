import styles from "./ValueStatement.module.css";
import { Box } from "@mui/material";
import BBGlobalLogoAlt from "@/components/icons/BBGlobal-logo-alt";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

const ValueStatement = () => {
  const lang = useLang();
  const valueStatement = home[lang]?.valueStatement;

  // ✅ Guard: si no hay contenido, no renderiza (evita el TypeError)
  if (!valueStatement || !valueStatement.content) return null;

  return (
    <Box>
      <Box className={styles.container}>
        <p>{valueStatement.content}</p>
        <BBGlobalLogoAlt width={230} height={43} />
      </Box>
    </Box>
  );
};

export default ValueStatement;
