import { ROUTES } from "@/lib/constants/routes";

export const FOOTER_SECTIONS = [
  {
    title: "Quick Links",
    links: [
      // { label: "Home", href: ROUTES.HOME },
      { label: "About Us", href: ROUTES.ABOUT },
      { label: "Services", href: ROUTES.SERVICES },
      { label: "Gallery", href: ROUTES.GALLERY },
      { label: "Blog", href: ROUTES.BLOG },
      { label: "Contact", href: ROUTES.CONTACT },
      { label: "Enquiry", href: ROUTES.ENQUIRY },
      // { label: "Franchise", href: ROUTES.FRANCHISE },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Car Interior Detailing", href: ROUTES.SERVICES },
      { label: "Exterior Polishing", href: ROUTES.SERVICES },
      { label: "Ceramic Coating", href: ROUTES.SERVICES },
      { label: "Paint Protection", href: ROUTES.SERVICES },
      { label: "Full Car Service", href: ROUTES.SERVICES },
    ],
  },
];
