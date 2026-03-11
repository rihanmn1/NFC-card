import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkAdminPassword, setAdminAuthenticated } from "@/lib/storage";
import { toast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [shaking, setShaking] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkAdminPassword(password)) {
      setAdminAuthenticated(true);
      navigate("/admin/dashboard");
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      toast({ title: "Invalid password", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative z-10">
      <div className="animate-fade-up w-full max-w-sm px-6">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-bold text-primary tracking-wide">
            CardLink
          </h1>
          <p className="text-muted-foreground font-body text-sm mt-2">Admin Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className={`w-full bg-surface border-b-2 border-primary/30 focus:border-primary rounded-md py-3 pl-10 pr-4 text-foreground font-body placeholder:text-muted-foreground outline-none transition-all duration-300 ${shaking ? "animate-shake" : ""}`}
              autoFocus
            />
          </div>
          <button
            type="submit"
            className="w-full btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold py-3 rounded-md transition-all"
          >
            Unlock Dashboard
          </button>
        </form>

        <p className="text-center text-muted-foreground/50 text-xs mt-12 font-body">
          Built by ElevenSolutions.in
        </p>
      </div>
    </div>
  );
}
