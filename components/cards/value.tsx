"use client";

import { ReactNode } from "react";

interface ValueCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <div className="bg-card text-card-foreground border-border group rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
      <div className="bg-primary/10 group-hover:bg-primary/15 mb-4 flex h-14 w-14 items-center justify-center rounded-lg transition-colors">
        <div className="text-primary">{icon}</div>
      </div>
      <h3 className="text-title text-foreground mb-3">{title}</h3>
      <p className="text-base opacity-80">{description}</p>
    </div>
  );
}
