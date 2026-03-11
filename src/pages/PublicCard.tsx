import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCardBySlug, getCardUrl, type BusinessCard } from "@/lib/storage";
import { downloadVCard } from "@/lib/vcard";
import { ContactChips } from "@/components/ContactChips";
import { QRSection } from "@/components/QRSection";
import { ShareButton } from "@/components/ShareButton";
import { Linkedin, Twitter, Instagram, Globe, MapPin, Loader2 } from "lucide-react";

export default function PublicCard() {
  const { slug } = useParams<{ slug: string }>();
  const [card, setCard] = useState<BusinessCard | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) { setLoading(false); return; }
    getCardBySlug(slug).then((c) => { setCard(c); setLoading(false); });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background relative z-10">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background relative z-10">
        <div className="text-center animate-fade-up">
          <h1 className="font-display text-4xl text-primary mb-2">Card Not Found</h1>
          <p className="text-muted-foreground font-body">This business card doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  const brandColor = card.brandColor || "#c9a84c";
  const cardUrl = getCardUrl(card.slug);

  const socials = [
    { url: card.linkedin, icon: Linkedin, label: "LinkedIn" },
    { url: card.twitter, icon: Twitter, label: "Twitter" },
    { url: card.instagram, icon: Instagram, label: "Instagram" },
    { url: card.website, icon: Globe, label: "Website" },
  ].filter((s) => s.url);

  const address = [card.street, card.city, card.state, card.pincode, card.country]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen bg-background relative z-10">
      {/* Hero */}
      <div
        className="relative pt-16 pb-12 px-6 text-center"
        style={{
          background: `linear-gradient(180deg, ${brandColor}15 0%, transparent 100%)`,
        }}
      >
        {/* Profile Photo */}
        <div className="animate-fade-up stagger-1 mx-auto mb-6">
          {card.photoUrl ? (
            <img
              src={card.photoUrl}
              alt={card.fullName}
              className="w-28 h-28 rounded-full mx-auto object-cover"
              style={{ boxShadow: `0 0 0 3px ${brandColor}`, border: `3px solid transparent` }}
            />
          ) : (
            <div
              className="w-28 h-28 rounded-full mx-auto flex items-center justify-center font-display text-3xl font-bold"
              style={{ backgroundColor: brandColor + "22", color: brandColor, boxShadow: `0 0 0 3px ${brandColor}` }}
            >
              {card.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        <h1 className="animate-fade-up stagger-2 font-display text-4xl sm:text-5xl font-bold text-foreground mb-2">
          {card.fullName}
        </h1>
        <p className="animate-fade-up stagger-3 font-body text-muted-foreground text-lg">
          {card.jobTitle}{card.jobTitle && card.company ? " · " : ""}{card.company}
        </p>
      </div>

      <div className="max-w-md mx-auto px-6 pb-16 space-y-8">
        <div className="animate-fade-up stagger-3">
          <ContactChips card={card} brandColor={brandColor} />
        </div>

        {card.bio && (
          <div className="animate-fade-up stagger-4" style={{ borderLeftColor: brandColor }}>
            <div className="border-l-2 pl-4" style={{ borderColor: brandColor }}>
              <p className="font-body text-foreground/80 text-sm leading-relaxed">{card.bio}</p>
            </div>
          </div>
        )}

        {socials.length > 0 && (
          <div className="animate-fade-up stagger-4 flex items-center justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url.startsWith("http") ? s.url : `https://${s.url}`}
                target="_blank"
                rel="noopener"
                className="p-3 rounded-full border border-border hover:border-primary/50 text-muted-foreground transition-all duration-300"
                style={{ ["--tw-shadow-color" as string]: brandColor }}
                title={s.label}
              >
                <s.icon className="h-5 w-5 hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        )}

        {address && (
          <div className="animate-fade-up stagger-5 flex items-start gap-3 text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
            <p className="font-body text-sm">{address}</p>
          </div>
        )}

        <div className="animate-fade-up stagger-5">
          <QRSection url={cardUrl} brandColor={brandColor} />
        </div>

        <button
          onClick={() => downloadVCard(card)}
          className="animate-fade-up stagger-6 w-full btn-gold-shimmer py-4 rounded-lg font-body font-semibold text-lg transition-all"
          style={{ backgroundColor: brandColor, color: "#0a0a0a" }}
        >
          Save Contact
        </button>

        <div className="animate-fade-up stagger-6">
          <ShareButton url={cardUrl} name={card.fullName} />
        </div>

        <p className="text-center text-muted-foreground/40 text-xs font-body pt-8">
          Powered by <span className="text-primary/50">CardLink</span> · ElevenSolutions.in
        </p>
      </div>
    </div>
  );
}
