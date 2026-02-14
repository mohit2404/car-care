"use client";

import * as React from "react";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ContactPage() {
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
      {/* Page Header */}
      <Section>
        <SectionContent className="pt-24 text-center">
          <p className="text-primary mb-4 text-xs font-semibold tracking-widest uppercase">
            Get in Touch
          </p>
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            Contact AutoCare
          </h1>
          <p className="mx-auto max-w-2xl text-lg opacity-80">
            Have questions about our services? We're here to help. Reach out to
            schedule an appointment or inquire about our premium automotive
            care.
          </p>
        </SectionContent>
      </Section>

      {/* Contact Information & Form */}
      <Section>
        <SectionContent className="">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Contact Info Cards */}
            <div className="space-y-6 lg:col-span-1">
              {/* Address */}
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                    <MapPin size={24} className="text-background" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold md:text-2xl">
                      Visit Us
                    </h3>
                    <p className="text-sm leading-relaxed opacity-80">
                      123 Premium Drive
                      <br />
                      Automotive District
                      <br />
                      City, State 12345
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                    <Phone size={24} className="text-background" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold md:text-2xl">
                      Call Us
                    </h3>
                    <a
                      href="tel:+15551234567"
                      className="hover:text-primary text-sm font-medium transition-colors"
                    >
                      +1 (555) 123-4567
                    </a>
                    <p className="mt-1 text-xs opacity-60">Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                    <Mail size={24} className="text-background" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold md:text-2xl">
                      Email Us
                    </h3>
                    <a
                      href="mailto:info@autocare.com"
                      className="hover:text-primary text-sm font-medium transition-colors"
                    >
                      info@autocare.com
                    </a>
                    <p className="mt-1 text-xs opacity-60">
                      Response within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                    <Clock size={24} className="text-background" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold md:text-2xl">
                      Hours
                    </h3>
                    <div className="space-y-1 text-sm opacity-80">
                      <p>Mon-Fri: 9AM - 6PM</p>
                      <p>Saturday: 10AM - 4PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                <h2 className="mb-6 text-2xl font-bold md:text-3xl">
                  Send us a Message
                </h2>

                {submitted && (
                  <div className="bg-success/10 border-success mb-6 rounded-lg border p-4">
                    <p className="text-sm font-medium">
                      Thank you! We'll be in touch within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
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
                      placeholder="John Doe"
                      className="input-premium w-full"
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
                      placeholder="john@example.com"
                      className="input-premium w-full"
                    />
                  </div>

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
                      placeholder="+1 (555) 123-4567"
                      className="input-premium w-full"
                    />
                  </div>

                  {/* Service Selection */}
                  <div>
                    <Label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium"
                    >
                      Service Interested In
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
                        className="w-full border h-11!"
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

                  {/* Message */}
                  <div>
                    <Label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Tell us about your vehicle and what you need..."
                      rows={5}
                      className="input-premium w-full resize-none border"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="group h-11">
                    Send Message
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Button>

                  <p className="text-center text-xs opacity-60">
                    We respect your privacy. Your information is secure and will
                    only be used to respond to your inquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>

      {/* Map Section */}
      <Section>
        <SectionContent>
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
            Find Us
          </h2>
          <div className="bg-muted h-64 w-full overflow-hidden rounded-lg shadow-sm md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0!3d40.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzAuMjcsIDAgLDAuMzU!5e0!3m2!1sen!2sus!4v0000000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </SectionContent>
      </Section>

      {/* CTA Section */}
      <Section className="bg-primary">
        <SectionContent>
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-background mb-4 text-2xl font-bold md:text-3xl">
                Ready to Transform Your Vehicle?
              </h2>
              <p className="text-primary-foreground/90 mb-8 leading-relaxed">
                Schedule your appointment or contact us with any questions. Our
                team is ready to provide the premium automotive care your
                vehicle deserves.
              </p>
              <Button variant={"outline"} className="group h-11">
                Book Appointment
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Clock size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Quick Response
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    We respond to inquiries within 24 hours
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Phone size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Easy Scheduling
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    Multiple contact options for your convenience
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-accent/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Mail size={24} className="text-background" />
                </div>
                <div>
                  <p className="text-background mb-1 font-bold">
                    Professional Service
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    Trusted by 500+ satisfied customers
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
