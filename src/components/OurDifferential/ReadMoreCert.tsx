"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ReadMoreCertProps {
  content: string;
  buttonMas?: string;
  buttonMenos?: string;
}

const ReadMoreCert = ({
  content,
  buttonMas = "Leer más",
  buttonMenos = "Leer menos",
}: ReadMoreCertProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        className="flex items-center gap-1 text-secondary font-semibold text-sm"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {expanded ? buttonMenos : buttonMas}
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-300 text-secondary-fixed ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="bg-surface-container-low rounded-xl p-6 mt-4 text-on-surface-variant text-sm leading-relaxed">
          {content}
        </div>
      )}
    </div>
  );
};

export default ReadMoreCert;
