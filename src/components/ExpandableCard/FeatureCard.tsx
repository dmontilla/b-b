import { Box } from "@mui/material";
import { ReactNode } from "react";
import styles from "./Cards.module.css";

const FeatureCard = ({ children }: { children: ReactNode }) => {
  return <Box className={styles.featureCard}>{children}</Box>;
};
export default FeatureCard;
