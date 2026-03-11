import { Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ShareButtonProps {
  url: string;
  name: string;
}

export function ShareButton({ url, name }: ShareButtonProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${name} - Digital Card`, url });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copied to clipboard!" });
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-border font-body text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-300"
    >
      <Share2 className="h-4 w-4" />
      Share this Card
    </button>
  );
}
