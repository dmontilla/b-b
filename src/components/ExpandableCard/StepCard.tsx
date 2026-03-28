import { ReactNode } from "react";

const StepCard = ({ children }: { children: ReactNode }) => {
  return (
    <div className="bg-primary-container rounded-xl p-6 space-y-3">
      {children}
    </div>
  );
};

export default StepCard;
