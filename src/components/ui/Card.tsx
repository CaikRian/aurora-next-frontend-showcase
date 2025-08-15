import React from "react";

export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass p-5">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div className="text-slate-300 text-sm">{children}</div>
    </div>
  );
}
