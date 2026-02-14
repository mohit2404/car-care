"use client";

import { ValueCard } from "@/components/cards/value";
import { Button } from "@/components/ui/button";
import { Section, SectionContent } from "@/components/ui/section";
import {
  Heart,
  Target,
  Award,
  Users,
  Wrench,
  Shield,
  ArrowRight,
} from "lucide-react";

const timelineEvents = [
  {
    year: "2009",
    title: "Foundation & Vision",
    description:
      "AutoCare was founded with a simple mission: deliver exceptional automotive care with uncompromising attention to detail.",
  },
  {
    year: "2012",
    title: "Expansion & Growth",
    description:
      "Opened our state-of-the-art facility with advanced diagnostic equipment and expanded our service offerings.",
  },
  {
    year: "2016",
    title: "Certification Excellence",
    description:
      "Team became certified in latest automotive technologies and techniques, including ceramic coating and paint protection.",
  },
  {
    year: "2020",
    title: "Industry Recognition",
    description:
      "Won Regional Excellence Award for Customer Service and became recognized leader in premium car detailing.",
  },
  {
    year: "2023",
    title: "Sustained Excellence",
    description:
      "Celebrated 15 years of service with 500+ satisfied customers and continued commitment to quality and innovation.",
  },
];

const values = [
  {
    icon: <Heart size={24} />,
    title: "Passion for Excellence",
    description:
      "Every vehicle is treated with the care and attention it deserves. We take pride in our work and never compromise on quality.",
  },
  {
    icon: <Target size={24} />,
    title: "Customer-First Approach",
    description:
      "Your satisfaction is our priority. We listen, communicate clearly, and exceed expectations on every engagement.",
  },
  {
    icon: <Shield size={24} />,
    title: "Trust & Reliability",
    description:
      "Built on 15 years of consistent service, expert knowledge, and honest, transparent communication with clients.",
  },
];

export default function About() {
  return (
    <>
      {/* Page Header */}
      <Section>
        <SectionContent className="relative isolate pt-28">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="bg-primary/5 absolute -top-40 -right-40 h-80 w-80 rounded-full" />
          </div>

          <div className="">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
                Our Story
              </p>
              <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
                Fifteen Years of Automotive Excellence
              </h1>
              <p className="leading-relaxed">
                Since 2009, AutoCare has been the trusted partner for discerning
                car owners who demand nothing less than perfection. We combine
                expert craftsmanship, cutting-edge technology, and genuine
                passion to deliver transformative automotive care.
              </p>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Company Story Section */}
      <Section>
        <SectionContent>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Visual */}
            <div className="relative order-2 h-96 overflow-hidden rounded-lg lg:order-1">
              <div className="from-primary/15 to-primary/15 absolute inset-0 flex items-center justify-center bg-linear-to-br">
                <div className="text-center">
                  <Wrench
                    size={48}
                    className="text-primary mx-auto mb-4 opacity-30"
                  />
                  <p className="text-primary font-semibold opacity-50">
                    Professional Workshop
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="mb-6 text-2xl font-bold md:text-3xl">
                Our Journey
              </h2>
              <p className="mb-4 leading-relaxed">
                What started as a small family-owned detailing shop has grown
                into a full-service automotive care center, serving hundreds of
                satisfied customers throughout the region. Our success is built
                on a foundation of expertise, integrity, and an unwavering
                commitment to exceeding expectations.
              </p>
              <p className="mb-6 leading-relaxed">
                Every team member shares a common philosophy: your vehicle
                deserves the best care possible. We invest continuously in
                advanced techniques, professional development, and premium
                materials to ensure we deliver nothing less than exceptional
                results.
              </p>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                  <Award size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-foreground mb-1 font-bold">
                    Industry Recognized
                  </p>
                  <p className="text-sm opacity-80">
                    Award-winning service with 98% customer satisfaction rate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Mission, Vision, Values */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Our Foundation
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Mission, Vision & Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Mission */}
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Target size={24} className="text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold md:text-2xl">Mission</h3>
              <p className="opacity-80">
                To provide exceptional automotive care services that transform
                vehicles and exceed customer expectations through expert
                craftsmanship and genuine passion.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Heart size={24} className="text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold md:text-2xl">Vision</h3>
              <p className="opacity-80">
                To be the most trusted, respected automotive care provider in
                the region, known for uncompromising quality and customer
                satisfaction.
              </p>
            </div>

            {/* Values */}
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                <Shield size={24} className="text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold md:text-2xl">
                Core Values
              </h3>
              <p className="opacity-80">
                Excellence, integrity, customer-first thinking, continuous
                improvement, and a commitment to making every interaction
                exceptional.
              </p>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Company Values Section */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              What Drives Us
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Our Values in Action
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <ValueCard key={index} {...value} />
            ))}
          </div>
        </SectionContent>
      </Section>

      {/* Experience & Expertise Section */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Our Track Record
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              15 Years of Excellence
            </h2>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-primary mb-2 text-4xl font-bold">500+</p>
              <p className="text-foreground font-semibold">Happy Customers</p>
              <p className="mt-1 text-sm opacity-60">
                Served across the region
              </p>
            </div>
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-primary mb-2 text-4xl font-bold">15+</p>
              <p className="text-foreground font-semibold">Years Experience</p>
              <p className="mt-1 text-sm opacity-60">
                Continuous service since 2009
              </p>
            </div>
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-primary mb-2 text-4xl font-bold">98%</p>
              <p className="text-foreground font-semibold">Satisfaction Rate</p>
              <p className="mt-1 text-sm opacity-60">
                Consistently exceeded expectations
              </p>
            </div>
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-primary mb-2 text-4xl font-bold">100%</p>
              <p className="text-foreground font-semibold">Quality Guarantee</p>
              <p className="mt-1 text-sm opacity-60">Every job, every time</p>
            </div>
          </div>

          <div className="bg-card text-card-foreground border-border rounded-lg border p-8 shadow-sm transition-shadow duration-200 hover:shadow-lg md:p-12">
            <h3 className="mb-4 text-xl font-bold md:text-2xl">
              Our Commitment to Quality
            </h3>
            <p className="text-primary mb-4 text-lg leading-relaxed">
              Quality isn't just a promise—it's our guarantee. Every vehicle
              that enters our facility receives the same meticulous attention to
              detail, whether it's a routine maintenance or a comprehensive
              restoration. We use only premium materials, employ certified
              technicians, and stand behind every service with our satisfaction
              guarantee.
            </p>
            <p className="text-primary text-base">
              Your trust is the foundation of our business. We've built our
              reputation one satisfied customer at a time, and we're committed
              to maintaining the highest standards in everything we do.
            </p>
          </div>
        </SectionContent>
      </Section>

      {/* Company Journey Timeline */}
      {/* <section className="section-pad bg-card border-border border-b">
        <div className="section-max">
          <div className="mb-12 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Our Evolution
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              The AutoCare Timeline
            </h2>
          </div>

          <CompanyTimeline events={timelineEvents} />
        </div>
      </section> */}

      {/* Team Highlights */}
      <Section>
        <SectionContent>
          <div className="mb-10 text-center">
            <p className="text-primary mb-2 text-xs font-semibold tracking-widest uppercase">
              Meet the Experts
            </p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Our Professional Team
            </h2>
            <p className="mx-auto max-w-2xl text-base opacity-80">
              Every member of our team is certified, experienced, and passionate
              about delivering exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                role: "Master Technician",
                description:
                  "20+ years in premium automotive care. Specializes in ceramic coatings and paint protection.",
              },
              {
                role: "Service Manager",
                description:
                  "15+ years of customer service excellence. Ensures every interaction exceeds expectations.",
              },
              {
                role: "Detail Specialist",
                description:
                  "12+ years of detailing expertise. Expert in exterior restoration and paint perfection.",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground border-border group rounded-lg border p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-lg"
              >
                <div className="bg-primary/10 group-hover:bg-primary/15 mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full transition-colors">
                  <Users size={40} className="text-primary" />
                </div>
                <h3 className="text-foreground mb-2 text-xl font-bold md:text-2xl">
                  {member.role}
                </h3>
                <p className="text-base opacity-80">{member.description}</p>
              </div>
            ))}
          </div>
        </SectionContent>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary">
        <SectionContent className="text-center">
          <h2 className="text-background mb-4 text-2xl font-bold md:text-3xl">
            Experience the AutoCare Difference
          </h2>
          <p className="text-primary-foreground/90 mb-8 text-lg leading-relaxed">
            Whether you're looking for meticulous exterior detailing,
            comprehensive mechanical repairs, or protective treatments, our team
            is ready to exceed your expectations.
          </p>
          <Button variant={"outline"} className="group h-11">
            Schedule Your Consultation
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Button>
        </SectionContent>
      </Section>
    </>
  );
}
