"use client";

import ServiceCard from "@/components/cards/service";
import { Button } from "@/components/ui/button";
import { Section, SectionContent } from "@/components/ui/section";
import {
  Droplets,
  Wrench,
  Shield,
  Zap,
  Sparkles,
  Wind,
  Hammer,
  Gauge,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  return (
    <>
      {/* Page Header */}
      <Section>
        <SectionContent className="pt-24">
          {/* Gradient accents */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="bg-accent/5 absolute -top-40 -right-40 h-80 w-80 rounded-full" />
            <div className="bg-accent/5 absolute -bottom-40 -left-40 h-80 w-80 rounded-full" />
          </div>

          <div className="section-max px-4 text-center md:px-8">
            <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
              Complete Automotive Solutions
            </p>
            <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
              Professional Services Built on Excellence
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed opacity-80">
              From meticulous detailing to comprehensive mechanical repairs, we
              provide complete automotive care using industry-leading techniques
              and premium products.
            </p>
          </div>
        </SectionContent>
      </Section>
      {/* Service Philosophy */}
      <Section>
        <SectionContent>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-2xl font-bold md:text-3xl">
                Our Service Philosophy
              </h2>
              <p className="mb-4 text-base leading-relaxed opacity-80">
                Every vehicle that comes through our doors is treated with the
                same meticulous care and attention to detail. We believe that
                quality automotive services should be accessible, transparent,
                and backed by genuine expertise.
              </p>
              <p className="mb-8 text-base leading-relaxed opacity-80">
                Our certified technicians combine cutting-edge technology with
                traditional craftsmanship to deliver results that exceed
                expectations. Whether it's a delicate paint correction or a
                complex mechanical repair, we approach every job with the same
                commitment to perfection.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="bg-accent mt-2.5 h-2 w-2 shrink-0 rounded-full" />
                  <span className="text-sm opacity-80">
                    Premium products and equipment
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-accent mt-2.5 h-2 w-2 shrink-0 rounded-full" />
                  <span className="text-sm opacity-80">
                    Certified and experienced technicians
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-accent mt-2.5 h-2 w-2 shrink-0 rounded-full" />
                  <span className="text-sm opacity-80">
                    Transparent pricing and communication
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-accent mt-2.5 h-2 w-2 shrink-0 rounded-full" />
                  <span className="text-sm opacity-80">
                    100% satisfaction guarantee
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg md:h-96">
              <div className="from-accent/20 to-primary/20 absolute inset-0 flex items-center justify-center bg-linear-to-br">
                <div className="text-center">
                  <div className="bg-accent/20 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-lg">
                    <Sparkles size={48} className="text-primary" />
                  </div>
                  <p className="text-primary text-lg font-bold">
                    Quality Excellence
                  </p>
                  <p className="text-primary/70 mt-2 text-sm">
                    Trusted Since 2009
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Detailing Services */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Expert Care
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Car Detailing Services
            </h2>
            <p className="mx-auto max-w-2xl text-base opacity-80">
              Transform your vehicle's appearance with our comprehensive
              detailing services using premium products and expert techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              icon={<Droplets size={24} />}
              title="Exterior Detailing"
              description="Complete exterior restoration with meticulous attention to every surface."
              features={[
                "Hand wash and dry",
                "Clay bar treatment",
                "Paint correction",
                "Wheel restoration",
              ]}
            />

            <ServiceCard
              icon={<Sparkles size={24} />}
              title="Paint Protection"
              description="Advanced protective coatings to maintain your vehicle's pristine appearance."
              features={[
                "Ceramic coating",
                "Paint protection film",
                "5-year warranty",
                "Scratch resistance",
              ]}
            />

            <ServiceCard
              icon={<Wind size={24} />}
              title="Interior Cleaning"
              description="Deep cleaning of cabin, upholstery, and trim for ultimate freshness."
              features={[
                "Vacuum and deep clean",
                "Leather conditioning",
                "Stain removal",
                "Air freshening",
              ]}
            />

            <ServiceCard
              icon={<Shield size={24} />}
              title="Polishing & Waxing"
              description="Professional polishing and protective wax application for lasting shine."
              features={[
                "Paint polishing",
                "UV protection",
                "Water repellent",
                "Enhanced gloss",
              ]}
            />

            <ServiceCard
              icon={<Zap size={24} />}
              title="Engine Detailing"
              description="Safe and thorough engine compartment cleaning and protection."
              features={[
                "Engine bay cleaning",
                "Protective coating",
                "Hose management",
                "Professional finish",
              ]}
            />

            <ServiceCard
              icon={<Wind size={24} />}
              title="Odor Removal"
              description="Advanced treatments to eliminate odors and refresh your vehicle."
              features={[
                "Ozone treatment",
                "Odor neutralization",
                "Air purification",
                "Long-lasting freshness",
              ]}
            />
          </div>

          {/* Detailing CTA */}
          <div className="bg-accent/5 border-accent/20 mt-12 rounded-lg border p-8 md:p-10 shadow-md">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h3 className="mb-2 text-xl font-bold">
                  Ready for a Professional Detailing?
                </h3>
                <p className="opacity-80">
                  Book your detailing service today and see the transformation
                  yourself.
                </p>
              </div>
              <Button className="group h-11">
                Schedule Detailing
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Repair Services */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Expert Repairs
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Mechanical Repair Services
            </h2>
            <p className="mx-auto max-w-2xl text-base opacity-80">
              Comprehensive mechanical repairs performed by certified
              technicians using state-of-the-art diagnostic equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              icon={<Wrench size={24} />}
              title="Brake Service"
              description="Complete brake system inspection, maintenance, and replacement services."
              features={[
                "Brake pad replacement",
                "Rotor resurfacing",
                "Brake fluid flush",
                "System inspection",
              ]}
            />

            <ServiceCard
              icon={<Gauge size={24} />}
              title="Engine Diagnostics"
              description="Advanced diagnostic services to identify and resolve engine issues."
              features={[
                "Computer diagnostics",
                "Sensor testing",
                "Performance analysis",
                "Detailed report",
              ]}
            />

            <ServiceCard
              icon={<Hammer size={24} />}
              title="Transmission Repair"
              description="Expert transmission maintenance and repair services for smooth operation."
              features={[
                "Fluid replacement",
                "Filter service",
                "Leak detection",
                "Performance tuning",
              ]}
            />

            <ServiceCard
              icon={<Zap size={24} />}
              title="Electrical Systems"
              description="Comprehensive electrical system inspection and repair services."
              features={[
                "Battery testing",
                "Alternator service",
                "Wiring diagnostics",
                "Lighting repair",
              ]}
            />

            <ServiceCard
              icon={<Shield size={24} />}
              title="Suspension & Steering"
              description="Professional suspension and steering system maintenance and repair."
              features={[
                "Alignment service",
                "Shock replacement",
                "Tie rod service",
                "Wheel balancing",
              ]}
            />

            <ServiceCard
              icon={<Wind size={24} />}
              title="Cooling System"
              description="Complete cooling system maintenance to keep your engine running cool."
              features={[
                "Fluid replacement",
                "Radiator service",
                "Hose inspection",
                "Leak repair",
              ]}
            />
          </div>

          {/* Repair CTA */}
          <div className="bg-primary text-primary-foreground mt-12 rounded-lg p-8 md:p-10">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h3 className="mb-2 text-xl font-bold">
                  Experiencing Mechanical Issues?
                </h3>
                <p className="text-primary-foreground/90">
                  Our certified technicians are ready to diagnose and resolve
                  your vehicle's mechanical concerns.
                </p>
              </div>
              <Button variant={"outline"} className="group text-primary h-11">
                Request Service
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Service Features */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Why Our Services Stand Out
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-accent/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <AlertCircle size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold">Transparent Process</h3>
              <p className="text-sm leading-relaxed opacity-80">
                We explain every service in detail before starting work. You'll
                understand what's being done and why, with no hidden surprises.
              </p>
            </div>

            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-accent/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Shield size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold">Quality Guarantee</h3>
              <p className="text-sm leading-relaxed opacity-80">
                Every service backed by our 100% satisfaction guarantee. If
                you're not completely satisfied, we'll make it right.
              </p>
            </div>

            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-accent/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Gauge size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold">
                State-of-the-Art Equipment
              </h3>
              <p className="text-sm leading-relaxed opacity-80">
                We invest in the latest technology and equipment to ensure
                accurate diagnostics and superior results on every job.
              </p>
            </div>

            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-accent/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Wrench size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold">Expert Technicians</h3>
              <p className="text-sm leading-relaxed opacity-80">
                Our certified technicians have extensive experience across all
                vehicle makes and models with ongoing professional training.
              </p>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary">
        <SectionContent>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-background mb-4 text-2xl font-bold md:text-3xl">
                Ready to Experience Premium Service?
              </h2>
              <p className="text-primary-foreground/90 mb-8 text-lg leading-relaxed">
                Whether you need detailing or repairs, our team is ready to
                provide the service your vehicle deserves. Contact us today for
                a consultation.
              </p>
              <Button variant={"outline"} className="group h-11">
                Get Started Now
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Droplets size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Detailing Experts
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    Complete exterior and interior care
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Wrench size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Repair Specialists
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    Certified technicians for all repairs
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Shield size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    100% Satisfaction
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    Guaranteed quality on every service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>
    </>
  );
}
