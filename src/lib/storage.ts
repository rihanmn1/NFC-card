import { supabase } from "./supabase";

export interface BusinessCard {
  id: string;
  slug: string;
  fullName: string;
  jobTitle: string;
  company: string;
  phone: string;
  countryCode: string;
  email: string;
  website: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  whatsapp: string;
  street: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  photoUrl: string;
  brandColor: string;
  bio: string;
  createdAt: string;
}

export interface AppSettings {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

const SETTINGS_KEY = "cardlink_settings";
const AUTH_KEY = "cardlink_auth";

export function generateSlug(name: string, company: string): string {
  return `${name}-${company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Map DB row (snake_case) to app model (camelCase)
function rowToCard(row: any): BusinessCard {
  return {
    id: row.id,
    slug: row.slug,
    fullName: row.full_name,
    jobTitle: row.job_title || "",
    company: row.company,
    phone: row.phone || "",
    countryCode: row.country_code || "+91",
    email: row.email || "",
    website: row.website || "",
    linkedin: row.linkedin || "",
    twitter: row.twitter || "",
    instagram: row.instagram || "",
    whatsapp: row.whatsapp || "",
    street: row.street || "",
    city: row.city || "",
    state: row.state || "",
    country: row.country || "India",
    pincode: row.pincode || "",
    photoUrl: row.photo_url || "",
    brandColor: row.brand_color || "#c9a84c",
    bio: row.bio || "",
    createdAt: row.created_at,
  };
}

// Map app model to DB row
function cardToRow(card: Partial<BusinessCard>) {
  const map: Record<string, any> = {};
  if (card.slug !== undefined) map.slug = card.slug;
  if (card.fullName !== undefined) map.full_name = card.fullName;
  if (card.jobTitle !== undefined) map.job_title = card.jobTitle;
  if (card.company !== undefined) map.company = card.company;
  if (card.phone !== undefined) map.phone = card.phone;
  if (card.countryCode !== undefined) map.country_code = card.countryCode;
  if (card.email !== undefined) map.email = card.email;
  if (card.website !== undefined) map.website = card.website;
  if (card.linkedin !== undefined) map.linkedin = card.linkedin;
  if (card.twitter !== undefined) map.twitter = card.twitter;
  if (card.instagram !== undefined) map.instagram = card.instagram;
  if (card.whatsapp !== undefined) map.whatsapp = card.whatsapp;
  if (card.street !== undefined) map.street = card.street;
  if (card.city !== undefined) map.city = card.city;
  if (card.state !== undefined) map.state = card.state;
  if (card.country !== undefined) map.country = card.country;
  if (card.pincode !== undefined) map.pincode = card.pincode;
  if (card.photoUrl !== undefined) map.photo_url = card.photoUrl;
  if (card.brandColor !== undefined) map.brand_color = card.brandColor;
  if (card.bio !== undefined) map.bio = card.bio;
  return map;
}

export async function getCards(): Promise<BusinessCard[]> {
  const { data, error } = await supabase
    .from("business_cards")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("getCards error:", error); return []; }
  return (data || []).map(rowToCard);
}

export async function getCardBySlug(slug: string): Promise<BusinessCard | undefined> {
  const { data, error } = await supabase
    .from("business_cards")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return undefined;
  return rowToCard(data);
}

export async function addCard(card: Omit<BusinessCard, "id" | "slug" | "createdAt">): Promise<BusinessCard> {
  let slug = generateSlug(card.fullName, card.company);
  // Check uniqueness
  let suffix = 0;
  while (true) {
    const { data } = await supabase.from("business_cards").select("id").eq("slug", slug).maybeSingle();
    if (!data) break;
    suffix++;
    slug = generateSlug(card.fullName, card.company) + `-${suffix}`;
  }

  const row = { ...cardToRow(card), slug };
  const { data, error } = await supabase.from("business_cards").insert(row).select().single();
  if (error) throw error;
  return rowToCard(data);
}

export async function updateCard(id: string, cardData: Partial<BusinessCard>): Promise<BusinessCard | null> {
  const row = cardToRow(cardData);

  // If name/company changed, regenerate slug
  if (cardData.fullName || cardData.company) {
    const { data: existing } = await supabase.from("business_cards").select("*").eq("id", id).single();
    if (existing) {
      const fullName = cardData.fullName || existing.full_name;
      const company = cardData.company || existing.company;
      let slug = generateSlug(fullName, company);
      let suffix = 0;
      while (true) {
        const { data } = await supabase.from("business_cards").select("id").eq("slug", slug).neq("id", id).maybeSingle();
        if (!data) break;
        suffix++;
        slug = generateSlug(fullName, company) + `-${suffix}`;
      }
      row.slug = slug;
    }
  }

  const { data, error } = await supabase.from("business_cards").update(row).eq("id", id).select().single();
  if (error) { console.error("updateCard error:", error); return null; }
  return rowToCard(data);
}

export async function deleteCard(id: string) {
  await supabase.from("business_cards").delete().eq("id", id);
}

// Settings & Auth (still localStorage)
export function getSettings(): AppSettings {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{"supabaseUrl":"","supabaseAnonKey":""}');
  } catch {
    return { supabaseUrl: "", supabaseAnonKey: "" };
  }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function isAdminAuthenticated(): boolean {
  return localStorage.getItem(AUTH_KEY) === "true";
}

export function setAdminAuthenticated(v: boolean) {
  if (v) localStorage.setItem(AUTH_KEY, "true");
  else localStorage.removeItem(AUTH_KEY);
}

export function checkAdminPassword(password: string): boolean {
  return password === atob("ZWxldm5AYWRtaW4yMDI1");
}

export function getCardUrl(slug: string): string {
  return `${window.location.origin}/card/${slug}`;
}
