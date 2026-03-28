import { ReactNode } from "react";

const FeatureCard = ({ children }: { children: ReactNode }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4 w-full">
      {children}
    </div>
  );
};

export default FeatureCard;
