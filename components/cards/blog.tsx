import { ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image?: string;
  readTime?: string;
  href?: string;
}

export default function BlogCard({
  id,
  title,
  excerpt,
  author,
  date,
  category,
  image,
  readTime = "5 min read",
  href = "#",
}: BlogCardProps) {
  return (
    <article className="bg-card text-card-foreground border-border group flex h-full flex-col rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
      {/* Featured Image */}
      {image && (
        <div className="from-accent/20 to-primary/20 relative mb-4 h-48 w-full overflow-hidden rounded-lg bg-linear-to-br">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="bg-accent/20 mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg">
                <Calendar size={32} className="text-primary opacity-60" />
              </div>
              <p className="text-xs font-medium opacity-60">Featured</p>
            </div>
          </div>
        </div>
      )}

      {/* Category Badge */}
      <div className="mb-3">
        <span className="bg-accent/50 text-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-foreground group-hover:text-primary mb-3 line-clamp-2 text-xl font-bold transition-colors">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="mb-4 line-clamp-3 grow text-sm opacity-80">{excerpt}</p>

      {/* Meta Information */}
      <div className="border-border mb-4 space-y-3 border-t pt-4">
        <div className="flex items-center gap-2 text-xs opacity-70">
          <User size={14} />
          <span>{author}</span>
        </div>
        <div className="flex items-center justify-between text-xs opacity-70">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>{date}</span>
          </div>
          <span>{readTime}</span>
        </div>
      </div>

      {/* CTA Link */}
      <Button asChild variant={"link"}>
        <Link href={href}>
          Read Article
          <ArrowRight size={16} />
        </Link>
      </Button>
    </article>
  );
}
