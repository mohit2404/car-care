"use client";

import * as React from "react";
import { CheckCircle, Clock, Shield, ArrowRight } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function EnquiryPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = React.useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      {/* Hero Section with Trust Message */}
      <Section>
        <SectionContent className="relative pt-24 text-center">
          {/* Subtle Accent Background */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="bg-accent/3 absolute -top-40 -right-40 h-80 w-80 rounded-full" />
            <div className="bg-accent/3 absolute -bottom-40 -left-40 h-80 w-80 rounded-full" />
          </div>

          <div className="">
            <div className="mx-auto max-w-2xl">
              <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
                Get Your Free Quote
              </p>
              <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl">
                Let's Transform Your Vehicle Today
              </h1>
              <p className="mb-8 text-lg leading-relaxed opacity-80">
                Tell us about your car care needs, and our expert team will
                provide a personalized quote and schedule your service at your
                convenience.
              </p>

              {/* Trust Indicators */}
              <div className="space-y-3 md:flex md:space-y-0">
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-primary shrink-0" />
                  <span className="text-sm opacity-80">
                    Quick response within 2 hours
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-primary shrink-0" />
                  <span className="text-sm opacity-80">
                    100% satisfaction guarantee
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-primary shrink-0" />
                  <span className="text-sm opacity-80">
                    No obligation for quote or consultation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Main Content - Form Section */}
      <Section>
        <SectionContent>
          <div className="mx-auto max-w-2xl">
            {/* Success Message */}
            {submitted && (
              <div className="bg-accent/10 border-accent/30 mb-8 rounded-lg border p-6 text-center">
                <h3 className="text-primary mb-2 text-xl font-bold md:text-2xl">
                  Thank You!
                </h3>
                <p className="opacity-80">
                  Your enquiry has been received. Our team will contact you
                  within 2 hours to confirm your service details and schedule.
                </p>
              </div>
            )}

            {/* Form */}
            <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <Label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Full Name
                    </Label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your full name"
                      className="input-premium"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <Label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email Address
                    </Label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                      className="input-premium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Phone */}
                  <div>
                    <Label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium"
                    >
                      Phone Number
                    </Label>
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="(555) 000-0000"
                      className="input-premium"
                    />
                  </div>

                  {/* Service Type */}
                  <div>
                    <Label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium"
                    >
                      Service Type
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        handleInputChange({
                          target: { name: "service", value },
                        } as React.ChangeEvent<HTMLSelectElement>)
                      }
                    >
                      <SelectTrigger
                        id="service"
                        className="h-11! w-full border"
                      >
                        <SelectValue placeholder="Select a service..." />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="detailing">
                          Exterior Detailing
                        </SelectItem>
                        <SelectItem value="interior">
                          Interior Cleaning
                        </SelectItem>
                        <SelectItem value="protection">
                          Paint Protection
                        </SelectItem>
                        <SelectItem value="repair">
                          Mechanical Repair
                        </SelectItem>
                        <SelectItem value="maintenance">
                          Maintenance Plan
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <Label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Service Details (Optional)
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your vehicle and what service you need..."
                    rows={5}
                  />
                </div>

                {/* Submit Button */}
                <Button type="submit" className="group h-11">
                  {submitted ? "Submitting..." : "Submit Enquiry"}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Button>

                {/* Form Footer Text */}
                <p className="text-center text-xs opacity-60">
                  We respect your privacy. Your information is secure and will
                  only be used to contact you about your enquiry.
                </p>
              </form>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Social Proof Section */}
      <Section>
        <SectionContent className="py-0">
          <div className="mx-auto max-w-2xl">
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {/* Customers */}
              <div className="text-center">
                <div className="text-primary mb-2 text-3xl font-bold">500+</div>
                <p className="text-sm opacity-80">Happy Customers</p>
              </div>

              {/* Experience */}
              <div className="text-center">
                <div className="text-primary mb-2 text-3xl font-bold">15+</div>
                <p className="text-sm opacity-80">Years Experience</p>
              </div>

              {/* Satisfaction */}
              <div className="text-center">
                <div className="text-primary mb-2 text-3xl font-bold">98%</div>
                <p className="text-sm opacity-80">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Alternative Contact Method */}
      <Section>
        <SectionContent>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Prefer to Call?
            </h2>
            <p className="mb-6 opacity-80">
              Our team is available by phone Monday to Friday, 8 AM to 6 PM.
              We're here to answer your questions immediately.
            </p>
            <a
              href="tel:+1234567890"
              className="btn-outline inline-flex items-center gap-2"
            >
              Call Us Now: (555) 123-4567
            </a>
          </div>
        </SectionContent>
      </Section>
    </>
  );
}
