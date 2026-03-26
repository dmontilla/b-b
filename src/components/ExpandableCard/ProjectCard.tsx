import { Box } from "@mui/material";
import { ReactNode } from "react";
import styles from "./Cards.module.css";

const ProjectCard = ({ children }: { children: ReactNode }) => {
  return <Box className={styles.projectCard}>{children}</Box>;
};
export default ProjectCard;
