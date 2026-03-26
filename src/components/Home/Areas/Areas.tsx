import { Box, Container, useMediaQuery, useTheme } from "@mui/material";
import styles from "./Areas.module.css";
import { AREAS } from "@/utils/home";
import { useLang } from "@/contexts/LangContext";
import home from "@/lang/home.json";

const Areas = () => {
  const lang = useLang();
  const areasTranslation = home[lang]?.areas;

  if (!areasTranslation || !Array.isArray(areasTranslation.areas)) {
  return null; // o un pequeño placeholder si querés
}

// ⬇️ Agregar esto
const labels = areasTranslation.areas;
const count = Math.min(AREAS.length, labels.length);

// ⬇️ En los map, usá slice(0, count) y labels[index]
{/* Ejemplo: */}
<Box className={styles.areas}>
  {AREAS.slice(0, count).map(({ image: ImageComponent }, index) => (
    <Box key={index} className={styles.areaItem}>
      <ImageComponent />
     <h4>{labels[index] ?? ""}</h4>
    </Box>
  ))}
</Box>

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Container>
      <Box className={styles.container}>
        <h3 className={styles.title}>{areasTranslation.title}</h3>
        <Box className={styles.areasContainer}>
          <Box className={styles.areas}>
            {AREAS?.map(({ image: ImageComponent }, index) => (
              <Box key={areasTranslation.areas[index]} className={styles.area}>
                <Box className={styles.areaImageContainer}>
                  <ImageComponent className={styles.areaImage} />
                </Box>
                <Box className={styles.areaTextContainer}>
                  <h3 className={styles.areaTitle}>
                    {areasTranslation.areas[index]}
                  </h3>
                </Box>
              </Box>
            ))}
          </Box>
          {!isMobile && (
            <>
              <Box className={styles.areas}>
                {AREAS?.map(({ image: ImageComponent }, index) => (
                  <Box
                    key={areasTranslation.areas[index]}
                    className={styles.area}
                  >
                    <Box className={styles.areaImageContainer}>
                      <ImageComponent className={styles.areaImage} />
                    </Box>
                    <Box className={styles.areaTextContainer}>
                      <h3 className={styles.areaTitle}>
                        {areasTranslation.areas[index]}
                      </h3>
                    </Box>
                  </Box>
                ))}
              </Box>
              <Box className={styles.areas}>
                {AREAS?.map(({ image: ImageComponent }, index) => (
                  <Box
                    key={areasTranslation.areas[index]}
                    className={styles.area}
                  >
                    <Box className={styles.areaImageContainer}>
                      <ImageComponent className={styles.areaImage} />
                    </Box>
                    <Box className={styles.areaTextContainer}>
                      <h3 className={styles.areaTitle}>
                        {areasTranslation.areas[index]}
                      </h3>
                    </Box>
                  </Box>
                ))}
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default Areas;
