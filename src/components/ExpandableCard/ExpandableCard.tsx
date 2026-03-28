"use client";
import React from "react";
import { ChevronDown } from "lucide-react";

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

  const handleToggle = () => {
    if (expanded) onClose?.();
    else onOpen?.();
  };

  const cardBase = expanded
    ? "bg-surface-container-low border-l-4 border-secondary-fixed rounded-2xl shadow-ambient"
    : "bg-surface-container-lowest rounded-2xl shadow-ambient hover:shadow-float transition-shadow";

  return (
    <div
      id={baseId}
      className={`${cardBase} overflow-hidden w-full${className && expanded ? ` ${className}` : ""}`}
      style={
        expanded && backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "100% 40%",
            }
          : {}
      }
    >
      {/* Summary / Header */}
      <button
        id={headerId}
        aria-controls={contentId}
        aria-expanded={expanded}
        onClick={handleToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        {hideTitleOnExpand && !expanded ? (
          <h3 className="font-headline font-bold text-lg text-on-surface leading-snug">
            {title}
          </h3>
        ) : (
          !hideTitleOnExpand && (
            <h3 className="font-headline font-bold text-lg text-on-surface leading-snug">
              {title}
            </h3>
          )
        )}
        <ChevronDown
          size={22}
          className={`flex-shrink-0 text-on-surface-variant transition-transform duration-200 ${expanded ? "rotate-180 text-secondary" : ""}`}
        />
      </button>

      {/* Details */}
      {expanded && (
        <div
          id={contentId}
          aria-labelledby={headerId}
          className="px-6 pb-6 pt-0 flex flex-col gap-4 border-t border-outline-variant"
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default ExpandableCard;
