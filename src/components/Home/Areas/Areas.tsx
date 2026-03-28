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
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-12 gap-3">
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">
              Industrias &amp; Sectores
            </span>
            <h3 className="font-headline font-extrabold text-3xl text-on-surface tracking-tight">
              {areasTranslation.title}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {AREAS.slice(0, count).map(({ image: ImageComponent }, index) => (
            <div
              key={index}
              className="emerald-trace inline-flex items-center gap-2 bg-surface-container-low rounded-full px-4 py-2 cursor-default transition-all hover:bg-surface-container"
            >
              <ImageComponent className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium text-on-surface-variant whitespace-nowrap">
                {labels[index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Areas;
