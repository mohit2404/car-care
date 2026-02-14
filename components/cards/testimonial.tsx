import { cn } from "@/lib/utils/cn";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  rating: number;
  image?: string;
  className?: string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  rating,
  image,
  className = "",
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground min-w-68 border-border rounded-lg border p-6 shadow-md transition-shadow duration-200 hover:shadow-lg",
        className,
      )}
    >
      {/* Rating */}
      <div className="mb-4 flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-primary text-primary" : "text-border"}
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="mb-6 leading-relaxed text-sm italic opacity-80">
        "{quote}"
      </blockquote>

      {/* Author Info */}
      <div className="flex items-center gap-3">
        {image && (
          <div className="bg-accent/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <span className="text-accent text-sm font-bold">
              {author.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <p className="text-foreground text-sm font-bold">{author}</p>
          <p className="text-xs opacity-60">{role}</p>
        </div>
      </div>
    </div>
  );
}
