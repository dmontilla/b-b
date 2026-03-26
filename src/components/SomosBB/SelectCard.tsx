import { Box } from "@mui/material";
import styles from "./SelectCard.module.css";
import { ExpandMore } from "@mui/icons-material";
import { usePathname } from "next/navigation";

const SelectCard = ({
  title,
  onCLick,
  section,
}: {
  title: string;
  section: "about-us" | "our-differential";
  onCLick: (section: "about-us" | "our-differential") => void;
}) => {
  const pathname = usePathname();
  return (
    <Box
      className={
        section === "about-us" ? styles.selectCard1 : styles.selectCard2
      }
      onClick={() => onCLick(section)}
    >
      <h2 className={section === "about-us" ? styles.title1 : styles.title2}>
        {title}
      </h2>
      <Box sx={{ display: "flex", justifyContent: "end", width: "100%" }}>
        <ExpandMore
          sx={{
            color: section === "about-us" ? "#082D5B" : "#C2ECDA",
            width: "70px",
            height: "70px",
          }}
        />
      </Box>
      {section === "about-us" && pathname?.endsWith("/somos-bb/about-us") && (
        <Box className={styles.aboutPseudoCard} />
      )}
      {section === "our-differential" &&
        pathname?.endsWith("/somos-bb/our-differential") && (
          <Box className={styles.diffPseudoCard} />
        )}
    </Box>
  );
};

export default SelectCard;
