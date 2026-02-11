"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { FOOTER_SECTIONS } from "@/data/footer";
import { PanelRight, PanelRightClose } from "lucide-react";
import { BRAND } from "@/lib/constants/brand";

type Props = {
  className?: string;
};

export default function Header({ className }: Props) {
  const pathname = usePathname();

  const [sidebarVisible, setSidebarVisible] = React.useState(false);
  const [borderVisible, setBorderVisible] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 5; //window.innerHeight * 0.4
      setBorderVisible(scrollY > threshold);
    };

    handleScroll(); // run once on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "bg-card text-card-foreground fixed top-0 left-0 z-40 w-full transition-colors duration-300",
        borderVisible ? "border-border border-b" : "",
        className,
      )}
    >
      <div className="wrapper flex items-center justify-between py-5">
        <div className="flex items-center gap-2">
          <div className="bg-primary h-8 w-8 rounded-full" />
          <Link href="/" className="text-xl font-bold">
            {BRAND.NAME}
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {FOOTER_SECTIONS[0].links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground text-sm transition hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          onClick={() => setSidebarVisible(!sidebarVisible)}
          variant={"ghost"}
          className="md:hidden"
        >
          <PanelRight className="size-5" />
        </Button>
      </div>

      {/* Backdrop */}
      <div
        onClick={() => setSidebarVisible(false)}
        className={cn(
          "bg-foreground/40 fixed inset-0 z-40 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          sidebarVisible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Mobile Drawer */}
      <aside
        className={cn(
          "bg-background fixed inset-y-0 right-0 z-50 w-full max-w-sm shadow-xl transition-transform duration-300 ease-out md:hidden",
          sidebarVisible ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between border-b p-5">
            <span className="text-lg font-semibold">Menu</span>
            <button
              onClick={() => setSidebarVisible(false)}
              aria-label="Close menu"
            >
              <PanelRightClose className="size-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-1 flex-col gap-6 px-6 py-8">
            {FOOTER_SECTIONS[0].links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarVisible(false)}
                className="hover:text-foreground text-lg font-medium transition hover:translate-x-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Optional footer */}
          <div className="text-muted-foreground border-t p-5 text-sm">
            © {new Date().getFullYear()} {BRAND.NAME}, All rights reserved.
          </div>
        </div>
      </aside>
    </header>
  );
}
