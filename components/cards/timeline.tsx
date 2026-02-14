"use client";

import { CheckCircle } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

interface CompanyTimelineProps {
  events: TimelineEvent[];
}

export function CompanyTimeline({ events }: CompanyTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="bg-border absolute top-0 bottom-0 left-0 w-0.5 md:left-1/2 md:translate-x-full md:transform" />

      <div className="space-y-12 md:space-y-16">
        {events.map((event, index) => (
          <div
            key={index}
            className={`relative pl-12 md:pl-0 ${
              index % 2 === 0
                ? "md:pr-1/2 md:mr-auto md:text-right"
                : "md:pl-1/2 md:ml-auto md:text-left"
            } w-full md:w-1/2`}
          >
            {/* Timeline dot */}
            <div className="bg-primary border-card absolute top-2 left-0 flex h-6 w-6 items-center justify-center rounded-full border-4 md:top-0 md:left-1/2 md:-translate-x-3 md:transform">
              <div className="bg-card h-2 w-2 rounded-full" />
            </div>

            {/* Content */}
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-caption text-primary mb-2">{event.year}</p>
              <h3 className="text-title mb-2">{event.title}</h3>
              <p className="text-base opacity-80">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
