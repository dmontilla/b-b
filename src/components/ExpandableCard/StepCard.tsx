import { Box } from "@mui/material";
import { ReactNode } from "react";
import styles from "./Cards.module.css";

const StepCard = ({ children }: { children: ReactNode }) => {
  return <Box className={styles.stepCard}>{children}</Box>;
};
export default StepCard;
