import { QRCodeCanvas } from "qrcode.react";

interface QRSectionProps {
  url: string;
  brandColor: string;
}

export function QRSection({ url, brandColor }: QRSectionProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-muted-foreground font-body text-xs uppercase tracking-widest">Scan to Save</p>
      <div className="p-4 bg-card rounded-xl border border-border">
        <QRCodeCanvas value={url} size={160} bgColor="#1a1a1a" fgColor={brandColor} />
      </div>
    </div>
  );
}
