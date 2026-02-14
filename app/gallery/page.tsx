"use client";

import * as React from "react";
import BeforeAfter from "@/components/cards/before-after";
import { ArrowRight } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

type ServiceCategory = "all" | "detailing" | "repair" | "protection";

interface GalleryProject {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  beforeImage?: string;
  afterImage?: string;
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] =
    React.useState<ServiceCategory>("all");

  const projects: GalleryProject[] = [
    {
      id: "1",
      title: "Complete Exterior Detailing",
      description:
        "Professional wash, clay treatment, and protective coating restore this luxury sedan to showroom condition.",
      category: "detailing",
      beforeImage:
        "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1552821206-0b13e08f3000?w=800&h=600&fit=crop",
    },
    {
      id: "2",
      title: "Paint Protection Film Application",
      description:
        "Advanced PPF protects high-impact areas while maintaining pristine appearance and sleek finish.",
      category: "protection",
      beforeImage:
        "https://images.unsplash.com/photo-1626399261769-a6a51e6c1c6d?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1626399261769-a6a51e6c1c6d?w=800&h=600&fit=crop",
    },
    {
      id: "3",
      title: "Interior Deep Clean & Restoration",
      description:
        "Complete interior refresh including upholstery restoration, leather conditioning, and odor elimination.",
      category: "detailing",
      beforeImage:
        "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1552821206-0b13e08f3000?w=800&h=600&fit=crop",
    },
    {
      id: "4",
      title: "Engine Bay Cleaning & Detailing",
      description:
        "Meticulous engine bay restoration highlights craftsmanship and attention to mechanical care.",
      category: "detailing",
      beforeImage:
        "https://images.unsplash.com/photo-1581274455760-f7fdd92f1e65?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1581274455760-f7fdd92f1e65?w=800&h=600&fit=crop",
    },
    {
      id: "5",
      title: "Ceramic Coating Application",
      description:
        "Professional ceramic coating provides lasting protection and unmatched deep shine.",
      category: "protection",
      beforeImage:
        "https://images.unsplash.com/photo-1626399261769-a6a51e6c1c6d?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1626399261769-a6a51e6c1c6d?w=800&h=600&fit=crop",
    },
    {
      id: "6",
      title: "Brake System Restoration",
      description:
        "Complete brake service with precision component restoration ensures safety and performance.",
      category: "repair",
      beforeImage:
        "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop",
      afterImage:
        "https://images.unsplash.com/photo-1552821206-0b13e08f3000?w=800&h=600&fit=crop",
    },
  ];

  const categories: { value: ServiceCategory; label: string }[] = [
    { value: "all", label: "All Projects" },
    { value: "detailing", label: "Detailing" },
    { value: "repair", label: "Repairs" },
    { value: "protection", label: "Protection" },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <Section>
        <SectionContent className="pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
              Our Work
            </p>
            <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
              Transformation Gallery
            </h1>
            <p className="text-lg leading-relaxed opacity-80">
              Explore our collection of professional detailing and repair
              projects. Hover or drag the slider to compare before and after
              results.
            </p>
          </div>
        </SectionContent>
      </Section>

      {/* Category Filters */}
      <Section>
        <SectionContent className="py-0">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`rounded-lg px-6 py-2.5 font-medium transition-all duration-200 ${
                  activeCategory === category.value
                    ? "bg-accent text-primary font-semibold-foreground shadow-md"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </SectionContent>
      </Section>

      {/* Gallery Grid */}
      <Section>
        <SectionContent>
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <BeforeAfter
                    title={project.title}
                    description={project.description}
                    beforeImage={project.beforeImage}
                    afterImage={project.afterImage}
                    beforeLabel="Before"
                    afterLabel="After"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg opacity-60">
                No projects found in this category.
              </p>
            </div>
          )}
        </SectionContent>
      </Section>

      {/* CTA Section */}
      <Section>
        <SectionContent>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Ready to Transform Your Vehicle?
            </h2>
            <p className="mb-8 text-lg leading-relaxed">
              See your vehicle featured in our next gallery. Schedule a
              consultation with our expert team today.
            </p>
            <Button className="group h-11">
              Start Your Project
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Button>
          </div>
        </SectionContent>
      </Section>
    </>
  );
}
