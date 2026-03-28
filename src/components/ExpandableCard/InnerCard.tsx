"use client";
import { ReactNode } from "react";

const InnerCard = ({
  children,
  title,
  type,
}: {
  type?: string;
  title?: string | null;
  children: ReactNode;
}) => {
  // type and title are accepted for prop-compatibility but layout is handled by the parent
  void type;
  void title;
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 flex flex-col items-start gap-4">
      {children}
    </div>
  );
};

export default InnerCard;
