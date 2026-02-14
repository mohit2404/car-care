"use client";

import { useState } from "react";
import BlogCard from "@/components/cards/blog";
import { ArrowRight, ChevronRight, ChevronLeft } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

// Sample blog data - in production, this would come from a database or CMS
const allBlogPosts = [
  {
    id: "1",
    title: "The Ultimate Guide to Car Detailing: Professional vs DIY",
    excerpt:
      "Discover the differences between professional car detailing and DIY methods. Learn what experts recommend for maintaining your vehicle's pristine condition.",
    author: "John Mitchell",
    date: "March 15, 2024",
    category: "Detailing",
    readTime: "8 min read",
    image: "/blog/detailing-guide.jpg",
  },
  {
    id: "2",
    title: "Ceramic Coatings Explained: Protect Your Paint Investment",
    excerpt:
      "Understand how ceramic coatings work and why they're worth the investment. We break down the science and benefits of modern paint protection.",
    author: "Sarah Johnson",
    date: "March 10, 2024",
    category: "Protection",
    readTime: "6 min read",
    image: "/blog/ceramic-coating.jpg",
  },
  {
    id: "3",
    title: "5 Signs Your Vehicle Needs Professional Brake Service",
    excerpt:
      "Your brakes are critical for safety. Learn the warning signs that indicate it's time for professional brake inspection and maintenance.",
    author: "Mike Chen",
    date: "March 5, 2024",
    category: "Repairs",
    readTime: "5 min read",
    image: "/blog/brake-service.jpg",
  },
  {
    id: "4",
    title: "Winter Car Care: Preparing Your Vehicle for Cold Weather",
    excerpt:
      "Essential tips for winterizing your vehicle. From tire selection to fluid checks, ensure your car is ready for harsh winter conditions.",
    author: "John Mitchell",
    date: "February 28, 2024",
    category: "Maintenance",
    readTime: "7 min read",
    image: "/blog/winter-care.jpg",
  },
  {
    id: "5",
    title: "The Benefits of Regular Professional Detailing",
    excerpt:
      "Discover how regular professional detailing extends your vehicle's lifespan and maintains its resale value. Investment in care pays off.",
    author: "Sarah Johnson",
    date: "February 20, 2024",
    category: "Detailing",
    readTime: "5 min read",
    image: "/blog/regular-detailing.jpg",
  },
  {
    id: "6",
    title:
      "Engine Diagnostics: Understanding Your Vehicle's Check Engine Light",
    excerpt:
      "What does the check engine light really mean? Learn about modern diagnostic systems and why professional diagnosis is crucial.",
    author: "Mike Chen",
    date: "February 15, 2024",
    category: "Repairs",
    readTime: "6 min read",
    image: "/blog/engine-diagnostics.jpg",
  },
  {
    id: "7",
    title: "Interior Detailing: Deep Cleaning Your Car's Cabin",
    excerpt:
      "Professional interior detailing goes far beyond vacuuming. Learn the techniques used to restore your vehicle's cabin to showroom condition.",
    author: "John Mitchell",
    date: "February 10, 2024",
    category: "Detailing",
    readTime: "5 min read",
    image: "/blog/interior-detailing.jpg",
  },
  {
    id: "8",
    title: "Suspension and Steering: When to Schedule Service",
    excerpt:
      "Signs of suspension and steering issues include unusual noises and pulling. Understand when professional service is necessary for safety.",
    author: "Mike Chen",
    date: "February 5, 2024",
    category: "Repairs",
    readTime: "6 min read",
    image: "/blog/suspension-service.jpg",
  },
  {
    id: "9",
    title: "Paint Protection Film: Invisible Shield for Your Vehicle",
    excerpt:
      "PPF offers invisible protection against rock chips and scratches. Explore this advanced protection technology and its installation process.",
    author: "Sarah Johnson",
    date: "January 30, 2024",
    category: "Protection",
    readTime: "7 min read",
    image: "/blog/ppf-protection.jpg",
  },
];

const categories = [
  "All Articles",
  "Detailing",
  "Repairs",
  "Protection",
  "Maintenance",
];
const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts by category
  const filteredPosts =
    selectedCategory === "All Articles"
      ? allBlogPosts
      : allBlogPosts.filter((post) => post.category === selectedCategory);

  // Paginate posts
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE,
  );

  // Reset to page 1 when category changes
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <>
      {/* Page Header */}
      <Section>
        <SectionContent className="pt-24 text-center">
          <div className="max-w-3xl">
            <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
              Knowledge Hub
            </p>
            <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
              Expert Car Care Insights & Tips
            </h1>
            <p className="text-lg leading-relaxed opacity-80">
              Stay informed with our latest articles on car detailing, repairs,
              maintenance, and protection. Learn from industry experts to keep
              your vehicle in pristine condition.
            </p>
          </div>
        </SectionContent>
      </Section>

      {/* Category Filters */}
      <Section>
        <SectionContent className="py-0">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`rounded-lg px-6 py-2 font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/30 text-foreground hover:bg-muted/50"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
          <p className="mt-4 text-sm opacity-60">
            Showing {paginatedPosts.length} of {filteredPosts.length} articles
          </p>
        </SectionContent>
      </Section>

      {/* Blog Grid */}
      <Section>
        <SectionContent className="">
          {paginatedPosts.length > 0 ? (
            <>
              <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedPosts.map((post) => (
                  <BlogCard key={post.id} {...post} href={`/blog/${post.id}`} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={20} />
                  </Button>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <Button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        variant={"outline"}
                        className={`h-10 w-10 rounded-lg font-medium transition-colors ${
                          currentPage === page
                            ? "bg-accent text-primary-foreground"
                            : "hover:bg-card border-border border"
                        }`}
                      >
                        {page}
                      </Button>
                    ),
                  )}

                  <Button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight size={20} />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg opacity-60">
                No articles found in this category.
              </p>
            </div>
          )}
        </SectionContent>
      </Section>

      {/* Subtle CTA Section */}
      <Section>
        <SectionContent>
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                Ready to Improve Your Vehicle?
              </h2>
              <p className="mb-6 text-base leading-relaxed opacity-80">
                Apply the insights from our blog to your own vehicle care
                routine. Contact our team for professional detailing and repair
                services.
              </p>
              <Button className="group h-11">
                Request Service
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
                <p className="text-primary mb-2 text-2xl font-bold">50+</p>
                <p className="text-sm opacity-80">Expert Articles</p>
              </div>
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
                <p className="text-primary mb-2 text-2xl font-bold">Monthly</p>
                <p className="text-sm opacity-80">New Content</p>
              </div>
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
                <p className="text-primary mb-2 text-2xl font-bold">24/7</p>
                <p className="text-sm opacity-80">Knowledge Access</p>
              </div>
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
                <p className="text-primary mb-2 text-2xl font-bold">Free</p>
                <p className="text-sm opacity-80">Always No Cost</p>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>
    </>
  );
}
