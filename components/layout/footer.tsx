"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { FOOTER_SECTIONS } from "@/data/footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/constants/brand";
import { Label } from "../ui/label";

export default function Footer() {
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  const emailIsValid = (value: string) => {
    // strict-ish email regex (good balance of correctness and not-too-strict)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!emailIsValid(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setSubmitting(true);
      // Simulate API call — replace with real API call
      await new Promise((r) => setTimeout(r, 900));

      // On success show toast and success state
      setSuccess(true);
      setEmail("");
      // toast.success("Thanks — you are subscribed to our newsletter.");
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="bg-card text-card-foreground">
      <div className="wrapper space-y-7">
        <div className="flex flex-col gap-7 md:flex-row">
          <div className="w-full space-y-5 lg:w-3/5">
            <div>
              <h3 className="mb-3 text-base font-semibold">Contact</h3>
              <div className="text-foreground/80 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="text-primary h-4 w-4" />
                  <a href={`tel:${BRAND.PHONE}`} className="hover:underline">
                    {BRAND.PHONE}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-primary h-4 w-4" />
                  <a href={`mailto:${BRAND.EMAIL}`} className="hover:underline">
                    {BRAND.EMAIL}
                  </a>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2">
              {FOOTER_SECTIONS.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-6 text-lg font-semibold">
                    {section.title}
                  </h3>
                  <ul className="space-y-4 text-sm">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group text-muted-foreground hover:text-foreground flex items-start gap-2 transition"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:pl-7 lg:w-2/5">
            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="bg-primary relative h-8 w-8 rounded-full">
                  {/* <Image
                    src="/logo.png"
                    alt="Pagedone"
                    fill
                    className="object-contain"
                  /> */}
                </div>
                <h3 className="text-xl font-semibold">{BRAND.NAME}</h3>
              </div>

              <h4 className="mb-1 text-sm font-semibold">
                Join Our Newsletter for Exclusive Updates
              </h4>
              <p className="text-foreground/80 mb-4 text-xs">
                Subscribe to Our Exclusive Newsletter for the Latest Updates
              </p>

              <form onSubmit={handleSubscribe} className="space-y-3">
                <div>
                  <Label htmlFor="email" className="sr-only">
                    Email
                  </Label>
                  <div className="space-y-2 lg:flex lg:gap-3 lg:space-y-0">
                    <Input
                      id="email"
                      placeholder={BRAND.EMAIL}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!error}
                      aria-describedby={error ? "email-error" : undefined}
                      className="h-11 flex-1"
                      type="email"
                    />
                    <Button
                      type="submit"
                      size={"lg"}
                      disabled={submitting}
                      className="h-11"
                    >
                      {submitting ? "..." : "Subscribe"}
                    </Button>
                  </div>
                  {error && (
                    <p
                      id="email-error"
                      className="text-destructive mt-2 text-sm"
                    >
                      {error}
                    </p>
                  )}
                  {success && (
                    <p className="mt-2 text-sm text-emerald-600">
                      Thanks for subscribing!
                    </p>
                  )}
                </div>
              </form>

              <div className="mt-4 flex items-center gap-4">
                <button
                  aria-label="Twitter"
                  className="rounded-md p-2 hover:bg-slate-50"
                >
                  <X className="h-5 w-5" />
                </button>
                <button
                  aria-label="Instagram"
                  className="rounded-md p-2 hover:bg-slate-50"
                >
                  <Instagram className="h-5 w-5" />
                </button>
                <button
                  aria-label="Facebook"
                  className="rounded-md p-2 hover:bg-slate-50"
                >
                  <Facebook className="h-5 w-5" />
                </button>
                <button
                  aria-label="Youtube"
                  className="rounded-md p-2 hover:bg-slate-50"
                >
                  <Youtube className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-muted-foreground border-t pt-5 text-xs">
          <p>
            © {new Date().getFullYear()} Car Detailing Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
