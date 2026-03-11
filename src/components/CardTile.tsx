import { useState, useRef, useCallback } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { type BusinessCard, getCardUrl } from "@/lib/storage";
import { Edit, Trash2, Copy, ExternalLink, QrCode, Download } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface CardTileProps {
  card: BusinessCard;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
  onCopyLink: () => void;
}

export function CardTile({ card, index, onEdit, onDelete, onCopyLink }: CardTileProps) {
  const [qrOpen, setQrOpen] = useState(false);
  const qrRef = useRef<HTMLCanvasElement>(null);
  const cardUrl = getCardUrl(card.slug);

  const downloadQR = useCallback(() => {
    const canvas = document.querySelector(`#qr-download-${card.id}`) as HTMLCanvasElement;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${card.slug}-qr.png`;
    a.click();
  }, [card.id, card.slug]);

  const initials = card.fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div
        className={`animate-fade-up stagger-${Math.min(index + 1, 6)} bg-card border border-border rounded-lg p-4 card-gold-glow`}
      >
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div
            className="h-11 w-11 rounded-full flex items-center justify-center font-display text-sm font-bold shrink-0"
            style={{ backgroundColor: card.brandColor + "22", color: card.brandColor }}
          >
            {initials}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-semibold text-foreground truncate">{card.fullName}</h3>
            <p className="text-muted-foreground font-body text-xs truncate">{card.jobTitle} · {card.company}</p>
            <p className="text-primary/60 font-mono text-[11px] mt-1 truncate">/card/{card.slug}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-border">
          <button onClick={onEdit} className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Edit">
            <Edit className="h-3.5 w-3.5" />
          </button>
          <button onClick={onDelete} className="p-2 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors" title="Delete">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button onClick={onCopyLink} className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Copy Link">
            <Copy className="h-3.5 w-3.5" />
          </button>
          <a href={cardUrl} target="_blank" rel="noopener" className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Preview">
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button onClick={() => setQrOpen(true)} className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-primary transition-colors" title="QR Code">
            <QrCode className="h-3.5 w-3.5" />
          </button>
          <button onClick={downloadQR} className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors ml-auto" title="Download QR">
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Hidden canvas for QR download */}
        <div className="hidden">
          <QRCodeCanvas id={`qr-download-${card.id}`} value={cardUrl} size={512} bgColor="#0a0a0a" fgColor="#c9a84c" />
        </div>
      </div>

      {/* QR Modal */}
      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="max-w-xs bg-background border-border text-center">
          <div className="flex flex-col items-center gap-4 py-4">
            <h3 className="font-display text-xl text-foreground">{card.fullName}</h3>
            <QRCodeCanvas value={cardUrl} size={200} bgColor="#0a0a0a" fgColor="#c9a84c" ref={qrRef} />
            <p className="text-muted-foreground font-mono text-xs break-all">{cardUrl}</p>
            <button
              onClick={downloadQR}
              className="btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold px-4 py-2 rounded-md flex items-center gap-2 text-sm"
            >
              <Download className="h-4 w-4" /> Download QR
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
