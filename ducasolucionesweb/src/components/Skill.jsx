import React from "react";

const Skill = ({ icon, title }) => {
  return (
    <div className="group bg-[var(--bg-color)] hover:bg-[var(--surface-1)] border-r border-b border-[var(--border-color)] transition-colors duration-200 p-5 flex items-center gap-3.5">
      <div className="text-[var(--text-secondary)] group-hover:text-[var(--accent-text)] transition-colors duration-200 shrink-0">
        {icon}
      </div>
      <span className="font-mono-tech text-[12px] text-[var(--text-primary)] tracking-[0.02em]">
        {title}
      </span>
    </div>
  );
};

export default Skill;
