import BBGlobalLogoAlt from "@/components/icons/BBGlobal-logo-alt";
import home from "@/lang/home.json";
import { useLang } from "@/contexts/LangContext";

const ValueStatement = () => {
  const lang = useLang();
  const valueStatement = home[lang]?.valueStatement;

  if (!valueStatement || !valueStatement.content) return null;

  return (
    <section className="py-24 bg-primary-container">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-10">
        <p className="font-headline font-extrabold text-secondary-fixed text-2xl md:text-4xl leading-snug tracking-tight max-w-3xl">
          &ldquo;{valueStatement.content}&rdquo;
        </p>
        <div className="opacity-50 brightness-0 invert hover:opacity-70 transition-opacity">
          <BBGlobalLogoAlt width={200} height={38} />
        </div>
      </div>
    </section>
  );
};

export default ValueStatement;
