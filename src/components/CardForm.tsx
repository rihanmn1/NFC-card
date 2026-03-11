import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { addCard, updateCard, type BusinessCard } from "@/lib/storage";
import { toast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";

interface CardFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingCard: BusinessCard | null;
  onSaved: () => void;
}

const emptyForm = {
  fullName: "", jobTitle: "", company: "",
  phone: "", countryCode: "+91", email: "", website: "",
  linkedin: "", twitter: "", instagram: "", whatsapp: "",
  street: "", city: "", state: "", country: "India", pincode: "",
  photoUrl: "", brandColor: "#c9a84c", bio: "",
};

export function CardForm({ open, onOpenChange, editingCard, onSaved }: CardFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingCard) {
      setForm({
        fullName: editingCard.fullName,
        jobTitle: editingCard.jobTitle,
        company: editingCard.company,
        phone: editingCard.phone,
        countryCode: editingCard.countryCode,
        email: editingCard.email,
        website: editingCard.website,
        linkedin: editingCard.linkedin,
        twitter: editingCard.twitter,
        instagram: editingCard.instagram,
        whatsapp: editingCard.whatsapp,
        street: editingCard.street,
        city: editingCard.city,
        state: editingCard.state,
        country: editingCard.country,
        pincode: editingCard.pincode,
        photoUrl: editingCard.photoUrl,
        brandColor: editingCard.brandColor,
        bio: editingCard.bio,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingCard, open]);

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.company) {
      toast({ title: "Name and Company are required", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      if (editingCard) {
        await updateCard(editingCard.id, form);
        toast({ title: "Card updated successfully!" });
      } else {
        const card = await addCard(form);
        const link = `${window.location.origin}/card/${card.slug}`;
        toast({ title: "Card created!", description: link });
      }
      onSaved();
      onOpenChange(false);
    } catch (err: any) {
      toast({ title: "Error saving card", description: err.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full bg-surface border-b-2 border-primary/20 focus:border-primary rounded-md py-2.5 px-3 text-foreground font-body text-sm placeholder:text-muted-foreground outline-none transition-all duration-300";
  const labelClass = "block text-xs font-body text-muted-foreground mb-1";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl h-[90vh] p-0 bg-background border-border">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="font-display text-2xl text-foreground">
            {editingCard ? "Edit Card" : "Create New Card"}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            {/* Basic Info */}
            <fieldset className="space-y-3">
              <legend className="font-display text-lg text-primary mb-2">Basic Information</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className={labelClass}>Full Name *</label><input className={inputClass} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="John Doe" /></div>
                <div><label className={labelClass}>Job Title</label><input className={inputClass} value={form.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} placeholder="CEO" /></div>
                <div><label className={labelClass}>Company *</label><input className={inputClass} value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Acme Inc" /></div>
                <div><label className={labelClass}>Bio / Tagline</label><input className={inputClass} value={form.bio} onChange={(e) => set("bio", e.target.value)} placeholder="Building the future" /></div>
              </div>
            </fieldset>

            {/* Contact */}
            <fieldset className="space-y-3">
              <legend className="font-display text-lg text-primary mb-2">Contact</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Phone</label>
                  <div className="flex gap-2">
                    <input className={`${inputClass} w-20`} value={form.countryCode} onChange={(e) => set("countryCode", e.target.value)} placeholder="+91" />
                    <input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="9876543210" />
                  </div>
                </div>
                <div><label className={labelClass}>Email</label><input className={inputClass} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="john@acme.com" /></div>
                <div><label className={labelClass}>Website</label><input className={inputClass} type="url" value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://acme.com" /></div>
                <div><label className={labelClass}>WhatsApp</label><input className={inputClass} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="+919876543210" /></div>
              </div>
            </fieldset>

            {/* Socials */}
            <fieldset className="space-y-3">
              <legend className="font-display text-lg text-primary mb-2">Social Links</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div><label className={labelClass}>LinkedIn</label><input className={inputClass} value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} placeholder="linkedin.com/in/..." /></div>
                <div><label className={labelClass}>Twitter/X</label><input className={inputClass} value={form.twitter} onChange={(e) => set("twitter", e.target.value)} placeholder="x.com/..." /></div>
                <div><label className={labelClass}>Instagram</label><input className={inputClass} value={form.instagram} onChange={(e) => set("instagram", e.target.value)} placeholder="instagram.com/..." /></div>
              </div>
            </fieldset>

            {/* Address */}
            <fieldset className="space-y-3">
              <legend className="font-display text-lg text-primary mb-2">Address</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2"><label className={labelClass}>Street</label><input className={inputClass} value={form.street} onChange={(e) => set("street", e.target.value)} placeholder="123 Main St" /></div>
                <div><label className={labelClass}>City</label><input className={inputClass} value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Mumbai" /></div>
                <div><label className={labelClass}>State</label><input className={inputClass} value={form.state} onChange={(e) => set("state", e.target.value)} placeholder="Maharashtra" /></div>
                <div><label className={labelClass}>Country</label><input className={inputClass} value={form.country} onChange={(e) => set("country", e.target.value)} placeholder="India" /></div>
                <div><label className={labelClass}>Pincode</label><input className={inputClass} value={form.pincode} onChange={(e) => set("pincode", e.target.value)} placeholder="400001" /></div>
              </div>
            </fieldset>

            {/* Branding */}
            <fieldset className="space-y-3">
              <legend className="font-display text-lg text-primary mb-2">Branding</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className={labelClass}>Profile Photo URL</label><input className={inputClass} value={form.photoUrl} onChange={(e) => set("photoUrl", e.target.value)} placeholder="https://..." /></div>
                <div>
                  <label className={labelClass}>Brand Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={form.brandColor} onChange={(e) => set("brandColor", e.target.value)} className="h-10 w-10 rounded cursor-pointer bg-transparent border-0" />
                    <input className={inputClass} value={form.brandColor} onChange={(e) => set("brandColor", e.target.value)} placeholder="#c9a84c" />
                  </div>
                </div>
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={saving}
              className="w-full btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold py-3 rounded-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingCard ? "Update Card" : "Create Card"}
            </button>
          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
