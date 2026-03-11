import { BusinessCard } from "./storage";

export function generateVCard(card: BusinessCard): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${card.fullName};;;`,
    `FN:${card.fullName}`,
    `ORG:${card.company}`,
    `TITLE:${card.jobTitle}`,
  ];

  if (card.phone) lines.push(`TEL;TYPE=CELL:${card.countryCode}${card.phone}`);
  if (card.email) lines.push(`EMAIL:${card.email}`);
  if (card.website) lines.push(`URL:${card.website}`);

  const adr = `;;${card.street};${card.city};${card.state};${card.pincode};${card.country}`;
  if (card.street || card.city) lines.push(`ADR:${adr}`);

  if (card.photoUrl && card.photoUrl.startsWith("http")) {
    lines.push(`PHOTO;VALUE=URI:${card.photoUrl}`);
  }

  lines.push("NOTE:Connect via CardLink · elevnsolutions.in");
  lines.push("END:VCARD");

  return lines.join("\r\n");
}

export function downloadVCard(card: BusinessCard) {
  const vcf = generateVCard(card);
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${card.fullName.replace(/\s+/g, "_")}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}
