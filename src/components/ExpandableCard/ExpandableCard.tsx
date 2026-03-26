import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./ExpandableCard.module.css";

function slugOf(v: unknown) {
  return String(v ?? "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const ExpandableCard: React.FC<{
  title: string;
  expanded?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  hideTitleOnExpand?: boolean;
  children: React.ReactNode;
  className?: string;
  backgroundImage?: string;
  /** opcional: si lo pasás, se usa como base para los IDs */
  id?: string;
}> = ({
  title,
  expanded = false,
  onClose,
  onOpen,
  children,
  hideTitleOnExpand = false,
  className,
  backgroundImage,
  id,
}) => {
  // IDs únicos por tarjeta (evita colisiones entre acordeones)
  const baseId = (id && slugOf(id)) || slugOf(title) || "accordion";
  const headerId = `${baseId}-header`;
  const contentId = `${baseId}-content`;

  return (
    <Accordion
      id={baseId}
      expanded={expanded}
      className={
        (expanded ? styles.open : styles.expandableCard) +
        (className && expanded ? ` ${className}` : "")
      }
      onChange={(_, isExpanded) => {
        if (isExpanded) onOpen?.();
        else onClose?.();
      }}
      sx={
        expanded && backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage}) !important`,
              backgroundSize: "cover !important",
              backgroundPosition: "100% 40% !important",
            }
          : {}
      }
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls={contentId}
        id={headerId}
      >
        {hideTitleOnExpand && !expanded ? (
          <Typography component="h3" className={styles.title}>
            {title}
          </Typography>
        ) : (
          !hideTitleOnExpand && (
            <Typography component="h3" className={styles.title}>
              {title}
            </Typography>
          )
        )}
      </AccordionSummary>

      <AccordionDetails
        className={styles.details}
        aria-labelledby={headerId}
        id={contentId}
      >
        {children}
      </AccordionDetails>
    </Accordion>
  );
};

export default ExpandableCard;
