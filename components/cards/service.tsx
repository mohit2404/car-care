import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  href?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  features,
  href = "#",
}: ServiceCardProps) {
  return (
    <div className="bg-card text-card-foreground border-border group rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Icon */}
      <div className="bg-primary/10 text-primary group-hover:bg-primary/20 mb-4 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-foreground mb-2 text-xl font-bold">{title}</h3>
      <p className="mb-4 text-sm opacity-80">{description}</p>

      {/* Features List */}
      <ul className="mb-6 space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm opacity-80">
            <span className="bg-primary mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Link */}
      <a
        href={href}
        className="text-primary inline-flex items-center gap-2 font-medium transition-all duration-200 hover:gap-3"
      >
        Learn More
        <ArrowRight size={16} />
      </a>
    </div>
  );
}
