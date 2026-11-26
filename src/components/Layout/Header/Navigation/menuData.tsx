import { HeaderItem } from "@/types/menu";
import { WHATSAPP_URL } from "@/utils/contact";

export const headerData: HeaderItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: WHATSAPP_URL },
];