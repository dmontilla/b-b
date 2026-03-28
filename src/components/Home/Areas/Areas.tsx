import styles from "./Areas.module.css";
import { AREAS } from "@/utils/home";
import { useLang } from "@/contexts/LangContext";
import home from "@/lang/home.json";

const Areas = () => {
  const lang = useLang();
  const areasTranslation = home[lang]?.areas;

  if (!areasTranslation || !Array.isArray(areasTranslation.areas)) return null;

  const labels = areasTranslation.areas;
  const count = Math.min(AREAS.length, labels.length);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.label}>Industrias & Sectores</span>
          <h3 className={styles.title}>{areasTranslation.title}</h3>
        </div>
        <div className={styles.grid}>
          {AREAS.slice(0, count).map(({ image: ImageComponent }, index) => (
            <div key={index} className={styles.area}>
              <ImageComponent className={styles.areaIcon} />
              <span className={styles.areaName}>{labels[index]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Areas;
