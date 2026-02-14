"use client";

import ServiceCard from "@/components/cards/service";
import TestimonialCard from "@/components/cards/testimonial";
import TrustIndicators from "@/components/cards/trust-indicator";
import BeforeAfter from "@/components/cards/before-after";
import {
  Droplets,
  Wrench,
  Shield,
  Zap,
  CheckCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Section>
        <SectionContent className="relative isolate pt-20">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="bg-accent/5 absolute -top-40 -right-40 h-80 w-80 rounded-full" />
            <div className="bg-accent/5 absolute -bottom-40 -left-40 h-80 w-80 rounded-full" />
          </div>

          <div className="">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                  Premium Automotive Excellence
                </p>
                <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
                  Transform Your Vehicle Into a Masterpiece
                </h1>
                <p className="mb-8 leading-relaxed">
                  Experience the pinnacle of professional car care. From
                  meticulous exterior detailing to comprehensive mechanical
                  repairs, we deliver showroom perfection with unwavering
                  attention to detail.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row md:justify-center lg:mb-0">
                  <Button className="group h-11">
                    Book Appointment
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Button>
                  <Button variant={"outline"} className="h-11" asChild>
                    <Link href={ROUTES.SERVICES}>View Services</Link>
                  </Button>
                </div>
              </div>

              {/* Visual Element */}
              <div className="relative h-64 overflow-hidden rounded-lg md:h-96">
                <div className="from-accent/20 to-primary/20 absolute inset-0 flex items-center justify-center bg-linear-to-br">
                  <div className="text-center">
                    <div className="bg-accent/20 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-lg">
                      <Zap size={40} className="text-primary" />
                    </div>
                    <p className="text-primary font-bold">
                      Premium Vehicle Care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Trust Indicators Section */}
      <Section>
        <SectionContent>
          <div className="">
            <div className="mb-12 text-center">
              <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                Why Choose Us
              </p>
              <h2 className="mb-8 text-2xl font-bold md:text-3xl">
                Trusted by Thousands
              </h2>
            </div>
            <TrustIndicators />
          </div>
        </SectionContent>
      </Section>

      {/* Services Section */}
      <Section id="services">
        <SectionContent>
          <div className="">
            <div className="mb-12 text-center">
              <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
                Our Expertise
              </p>
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                Premium Services
              </h2>
              <p className="mx-auto max-w-2xl text-base opacity-80">
                Comprehensive automotive solutions designed to keep your vehicle
                looking and performing at its best.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                icon={<Droplets size={24} />}
                title="Exterior Detailing"
                description="Professional wash, clay bar treatment, and protective coating for a showroom finish."
                features={[
                  "Hand wash and dry",
                  "Clay bar treatment",
                  "Paint protection coating",
                  "Wheel restoration",
                ]}
              />

              <ServiceCard
                icon={<Zap size={24} />}
                title="Interior Cleaning"
                description="Deep cleaning of cabin, upholstery, and trim to restore interior beauty and freshness."
                features={[
                  "Vacuum and deep clean",
                  "Leather conditioning",
                  "Stain removal",
                  "Air freshening",
                ]}
              />

              <ServiceCard
                icon={<Shield size={24} />}
                title="Paint Protection"
                description="Advanced ceramic coating and PPF for long-lasting protection against environmental damage."
                features={[
                  "Ceramic coating",
                  "Paint protection film",
                  "Scratch resistance",
                  "5-year warranty",
                ]}
              />

              <ServiceCard
                icon={<Wrench size={24} />}
                title="Mechanical Repair"
                description="Expert diagnosis and repair of all vehicle systems by certified technicians."
                features={[
                  "Brake service",
                  "Engine diagnostics",
                  "Fluid replacement",
                  "Part replacement",
                ]}
              />

              <ServiceCard
                icon={<Clock size={24} />}
                title="Mobile Service"
                description="Convenient on-site detailing and service at your location or workplace."
                features={[
                  "Flexible scheduling",
                  "On-location service",
                  "Same-day availability",
                  "Professional team",
                ]}
              />

              <ServiceCard
                icon={<CheckCircle size={24} />}
                title="Maintenance Plans"
                description="Customized maintenance packages to keep your vehicle in peak condition year-round."
                features={[
                  "Monthly detailing",
                  "Fluid checks",
                  "Tire rotation",
                  "Priority scheduling",
                ]}
              />
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Before/After Section */}
      <Section>
        <SectionContent>
          <div className="mb-12 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              See the Difference
            </p>
            <h2 className="mb-8 text-2xl font-bold md:text-3xl">
              Transformation Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <BeforeAfter
              title="Complete Exterior Detailing"
              description="Professional wash, clay treatment, and protective coating restore this vehicle to showroom condition."
              beforeLabel="Before"
              afterLabel="After"
            />
            <BeforeAfter
              title="Paint Protection & Shine"
              description="Ceramic coating application provides lasting protection and an unmatched deep shine."
              beforeLabel="Before"
              afterLabel="After"
            />
          </div>
        </SectionContent>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials">
        <SectionContent>
          <div className="mb-12 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Client Stories
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              What Our Customers Say
            </h2>
            <p className="mx-auto max-w-2xl text-base opacity-80">
              Real experiences from satisfied customers who trust us with their
              most valued possessions.
            </p>
          </div>

          <div className="flex gap-5 overflow-x-auto">
            <TestimonialCard
              quote="The attention to detail is absolutely incredible. My car has never looked better!"
              author="Sarah Johnson"
              role="BMW Owner"
              rating={5}
            />

            <TestimonialCard
              quote="Professional service, competitive pricing, and they actually care about your vehicle. Highly recommended!"
              author="Michael Chen"
              role="Mercedes Owner"
              rating={5}
            />

            <TestimonialCard
              quote="From exterior detailing to mechanical repair, they handle everything with expertise. Worth every penny."
              author="Jennifer Martinez"
              role="Tesla Owner"
              rating={5}
            />
          </div>
        </SectionContent>
      </Section>

      {/* CTA Section */}
      <Section className="bg-primary">
        <SectionContent className="py-7 md:py-16">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-background mb-4 text-2xl font-bold md:text-3xl">
                Ready for a Transformation?
              </h2>
              <p className="text-primary-foreground/90 mb-8 leading-relaxed">
                Schedule your appointment today and experience the difference
                professional automotive care and expertise can make for your
                vehicle.
              </p>
              <Button variant={"secondary"} className="group h-11">
                Schedule Appointment
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <CheckCircle size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Fast & Convenient
                  </p>
                  <p className="text-primary-foreground/80 text-xs">
                    Book online or call for immediate scheduling
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Shield size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Guaranteed Quality
                  </p>
                  <p className="text-primary-foreground/80 text-xs">
                    100% satisfaction guarantee on all services
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Zap size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">Expert Team</p>
                  <p className="text-primary-foreground/80 text-xs">
                    Certified professionals with 15+ years experience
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
