import { useNavigate } from "react-router-dom";
import { CreditCard, ArrowRight } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative z-10 px-6">
      <div className="text-center max-w-lg">
        <div className="animate-fade-up stagger-1 flex items-center justify-center gap-3 mb-8">
          <CreditCard className="h-8 w-8 text-primary" />
        </div>

        <h1 className="animate-fade-up stagger-2 font-display text-6xl sm:text-7xl font-bold text-foreground tracking-tight mb-4">
          Card<span className="text-primary">Link</span>
        </h1>

        <p className="animate-fade-up stagger-3 font-body text-muted-foreground text-lg mb-10 leading-relaxed">
          Create stunning digital business cards. Share instantly with a link or QR code.
        </p>

        <button
          onClick={() => navigate("/admin")}
          className="animate-fade-up stagger-4 btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-md inline-flex items-center gap-2 text-base"
        >
          Admin Dashboard <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <p className="animate-fade-up stagger-6 absolute bottom-8 text-muted-foreground/30 text-xs font-body">
        Powered by CardLink · ElevenSolutions.in
      </p>
    </div>
  );
}
