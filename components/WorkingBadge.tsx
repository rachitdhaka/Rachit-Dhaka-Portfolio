import React from "react";

export const GreenCircle = () => {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-pluse rounded-full bg-emerald-400 opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    </span>
  );
};

const WorkingBadge = () => {
  return (
    <span className="inline-flex items-baseline gap-1.5 rounded border border-emerald-300 bg-emerald-100/80 px-1 py-0.5 text-[10px] font-medium text-emerald-800 backdrop-blur-sm transition-colors dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
      <GreenCircle />
      <span>Working</span>
    </span>
  );
};

export default WorkingBadge;
