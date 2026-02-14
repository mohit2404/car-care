"use client";

import * as React from "react";
import { useState } from "react";

interface BeforeAfterProps {
  title: string;
  description: string;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfter({
  title,
  description,
  beforeImage = "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=500&fit=crop",
  afterImage = "https://images.unsplash.com/photo-1552821206-0b13e08f3000?w=500&h=500&fit=crop",
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2 text-xl font-bold md:text-2xl">{title}</h3>
        <p className="opacity-80">{description}</p>
      </div>

      <div
        className="bg-muted relative aspect-square w-full cursor-col-resize overflow-hidden rounded-lg"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSliderPosition(50)}
      >
        {/* After Image */}
        <img
          src={afterImage || "/placeholder.svg"}
          alt={afterLabel}
          className="h-full w-full object-cover"
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage || "/placeholder.svg"}
            alt={beforeLabel}
            className="h-full w-screen object-cover"
          />
        </div>

        {/* Slider Handle */}
        <div
          className="bg-accent absolute top-0 bottom-0 w-1"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="bg-accent absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 transform items-center justify-center rounded-full shadow-lg">
            <div className="flex gap-1">
              <div className="h-4 w-1 rounded-sm bg-white" />
              <div className="h-4 w-1 rounded-sm bg-white" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="bg-primary text-primary-foreground absolute top-4 left-4 rounded px-3 py-2 text-sm font-medium">
          {beforeLabel}
        </div>
        <div className="bg-primary text-primary-foreground absolute top-4 right-4 rounded px-3 py-2 text-sm font-medium">
          {afterLabel}
        </div>
      </div>
    </div>
  );
}
