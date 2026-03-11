import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAdminAuthenticated, getSettings, saveSettings, type AppSettings } from "@/lib/storage";
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { Database, Save, CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function AdminSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<AppSettings>({ supabaseUrl: "", supabaseAnonKey: "" });
  const [connectionStatus, setConnectionStatus] = useState<"idle" | "checking" | "connected" | "error">("idle");

  useEffect(() => {
    if (!isAdminAuthenticated()) { navigate("/admin"); return; }
    setSettings(getSettings());
    checkConnection();
  }, [navigate]);

  const checkConnection = async () => {
    setConnectionStatus("checking");
    try {
      const { error } = await supabase.from("_dummy_check").select("*").limit(1);
      if (
        error && 
        !error.message.includes("does not exist") && 
        !error.message.includes("permission denied") &&
        !error.message.includes("Could not find the table")
      ) {
        setConnectionStatus("error");
      } else {
        setConnectionStatus("connected");
      }
    } catch {
      setConnectionStatus("error");
    }
  };

  const handleSave = () => {
    saveSettings(settings);
    toast({ title: "Settings saved successfully! Reloading..." });
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background relative z-10">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border px-4">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
            <h2 className="ml-4 font-display text-xl text-foreground">Settings</h2>
          </header>

          <main className="flex-1 p-6 overflow-auto max-w-2xl">
            <div className="animate-fade-up space-y-8">
              {/* Connection Status */}
              <div className="bg-card border border-border rounded-lg p-5 card-gold-glow">
                <div className="flex items-center gap-3 mb-3">
                  <Database className="h-5 w-5 text-primary" />
                  <h3 className="font-display text-2xl text-foreground">Supabase Connection</h3>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  {connectionStatus === "checking" && (
                    <><Loader2 className="h-4 w-4 text-primary animate-spin" /><span className="text-muted-foreground font-body text-sm">Checking connection...</span></>
                  )}
                  {connectionStatus === "connected" && (
                    <><CheckCircle className="h-4 w-4 text-green-500" /><span className="text-green-500 font-body text-sm">Connected</span></>
                  )}
                  {connectionStatus === "error" && (
                    <><XCircle className="h-4 w-4 text-destructive" /><span className="text-destructive font-body text-sm">Connection failed</span></>
                  )}
                </div>

                <p className="text-muted-foreground font-mono text-xs break-all">
                  Connected to: {settings.supabaseUrl || "https://nwkngpjrijhwidrpatrn.supabase.co (Default)"}
                </p>
              </div>

              {/* Additional Settings */}
              <div>
                <p className="text-muted-foreground font-body text-sm mb-6">
                  Override default Supabase credentials (optional). The project is already connected with hardcoded keys.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-body text-muted-foreground mb-2">Supabase Project URL</label>
                  <input
                    type="url"
                    value={settings.supabaseUrl}
                    onChange={(e) => setSettings({ ...settings, supabaseUrl: e.target.value })}
                    placeholder="https://your-project.supabase.co"
                    className="w-full bg-surface border-b-2 border-primary/30 focus:border-primary rounded-md py-3 px-4 text-foreground font-body placeholder:text-muted-foreground outline-none transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-body text-muted-foreground mb-2">Supabase Anon Key</label>
                  <input
                    type="password"
                    value={settings.supabaseAnonKey}
                    onChange={(e) => setSettings({ ...settings, supabaseAnonKey: e.target.value })}
                    placeholder="eyJhbGciOiJIUzI1NiIs..."
                    className="w-full bg-surface border-b-2 border-primary/30 focus:border-primary rounded-md py-3 px-4 text-foreground font-mono text-sm placeholder:text-muted-foreground outline-none transition-all duration-300"
                  />
                </div>
              </div>

              <button
                onClick={handleSave}
                className="btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold px-6 py-3 rounded-md flex items-center gap-2"
              >
                <Save className="h-4 w-4" /> Save Settings
              </button>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
