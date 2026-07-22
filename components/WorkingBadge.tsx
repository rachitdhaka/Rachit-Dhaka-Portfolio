import React from "react";

export const GreenCircle = () => {
  return <div className="rounded-full bg-green-500 size-1"></div>;
};

const WorkingBadge = () => {
  return (
    <div className="px-1 py-0.5 border border-green-400 bg-green-200 rounded flex items-baseline gap-1 text-[8px]">
      <GreenCircle />
      <span className="txt-black">Working</span>
    </div>
  );
};

export default WorkingBadge;
