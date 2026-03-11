import { createClient } from "@supabase/supabase-js";

const DEFAULT_URL = "https://nwkngpjrijhwidrpatrn.supabase.co";
const DEFAULT_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53a25ncGpyaWpod2lkcnBhdHJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMzM2NjcsImV4cCI6MjA4ODgwOTY2N30.R2HgMkkrnOY2td-wExqGLNGZL1JR7aVdmGMVx5vjG1g";

function getSupabaseConfig() {
  try {
    const stored = localStorage.getItem("cardlink_settings");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.supabaseUrl && parsed.supabaseAnonKey) {
        return { url: parsed.supabaseUrl, key: parsed.supabaseAnonKey };
      }
    }
  } catch (e) {
    console.error("Failed to parse stored Supabase settings", e);
  }
  return { url: DEFAULT_URL, key: DEFAULT_ANON_KEY };
}

const config = getSupabaseConfig();

export const supabase = createClient(config.url, config.key);
