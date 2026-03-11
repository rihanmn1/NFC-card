import { type BusinessCard } from "@/lib/storage";
import { Phone, Mail, MessageCircle } from "lucide-react";

interface ContactChipsProps {
  card: BusinessCard;
  brandColor: string;
}

export function ContactChips({ card, brandColor }: ContactChipsProps) {
  const chips = [
    card.phone && {
      label: "Call",
      icon: Phone,
      href: `tel:${card.countryCode}${card.phone}`,
    },
    card.email && {
      label: "Email",
      icon: Mail,
      href: `mailto:${card.email}`,
    },
    card.whatsapp && {
      label: "WhatsApp",
      icon: MessageCircle,
      href: `https://wa.me/${card.whatsapp.replace(/[^0-9]/g, "")}`,
    },
  ].filter(Boolean) as Array<{ label: string; icon: typeof Phone; href: string }>;

  if (chips.length === 0) return null;

  return (
    <div className="flex items-center justify-center gap-3 flex-wrap">
      {chips.map((chip) => (
        <a
          key={chip.label}
          href={chip.href}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border font-body text-sm text-foreground hover:border-primary/50 transition-all duration-300"
          style={{ ["--hover-glow" as string]: brandColor }}
        >
          <chip.icon className="h-4 w-4 text-primary" />
          {chip.label}
        </a>
      ))}
    </div>
  );
}
