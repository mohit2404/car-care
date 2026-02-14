"use client";

import * as React from "react";
import { Award, Users, Zap } from "lucide-react";

interface Indicator {
  icon: React.ReactNode;
  value: string;
  label: string;
  description: string;
}

interface TrustIndicatorsProps {
  indicators?: Indicator[];
}

export default function TrustIndicators({ indicators }: TrustIndicatorsProps) {
  const defaultIndicators: Indicator[] = [
    {
      icon: <Award size={32} />,
      value: "15+",
      label: "Years Experience",
      description: "Trusted by thousands of satisfied customers",
    },
    {
      icon: <Users size={32} />,
      value: "5,000+",
      label: "Happy Customers",
      description: "Consistently delivering excellence and quality",
    },
    {
      icon: <Zap size={32} />,
      value: "98%",
      label: "Satisfaction Rate",
      description: "Industry-leading customer satisfaction scores",
    },
  ];

  const itemsToDisplay = indicators || defaultIndicators;

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {itemsToDisplay.map((indicator, index) => (
        <div
          key={index}
          className="card-premium group flex flex-col items-center text-center transition-shadow duration-300 hover:shadow-lg"
        >
          <div className="bg-primary/10 text-primary group-hover:bg-primary/20 mb-4 flex h-16 w-16 items-center justify-center rounded-lg transition-colors duration-300">
            {indicator.icon}
          </div>
          <div className="text-primary mb-2 text-4xl font-bold">
            {indicator.value}
          </div>
          <h3 className="mb-2 text-lg font-bold">{indicator.label}</h3>
          <p className="text-sm opacity-80">{indicator.description}</p>
        </div>
      ))}
    </div>
  );
}
