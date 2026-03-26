import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { ReactNode, useState } from "react";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import styles from "./Cards.module.css";
import expCardStyles from "./ExpandableCard.module.css";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const InnerCard = ({
  title,
  children,
  type,
}: {
  type?: string;
  title?: string | null;
  children: ReactNode;
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [expanded, setExpanded] = useState(false);

  const handleChange = () => {
    setExpanded(!expanded);
  };

  const [seeMoreExpanded, setSeeMoreExpanded] = useState(false);

  const handleExpandClick = () => {
    setSeeMoreExpanded(!seeMoreExpanded);
  };

  if (isMobile && type === "seeMore") {
    return (
      <Box
        className={styles.innerCard}
        sx={{ padding: "20px 20px 50px 20px !important", position: "relative" }}
      >
        <Box overflow="hidden" height={seeMoreExpanded ? "auto" : "256px"}>
          {children}
          <Box
            onClick={handleExpandClick}
            sx={{
              position: "absolute",
              bottom: "10px",
              right: "20px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {!seeMoreExpanded ? (
              <p className={styles.seeMore}>Leer más</p>
            ) : (
              <p className={styles.seeMore}>Leer menos</p>
            )}
            <ExpandMoreIcon
              sx={{
                width: "30px !important",
                transform: seeMoreExpanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </Box>
        </Box>
      </Box>
    );
  }

  if (isMobile && type === "accordion") {
    return (
      <Accordion
        className={styles.innerCard}
        expanded={expanded}
        onChange={handleChange}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography component="h3" className={expCardStyles.titleMobile}>
            {title}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>{children}</AccordionDetails>
      </Accordion>
    );
  }
  return <Box className={styles.innerCard}>{children}</Box>;
};
export default InnerCard;
