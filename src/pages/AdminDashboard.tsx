import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAdminAuthenticated, getCards, deleteCard, getCardUrl, type BusinessCard } from "@/lib/storage";
import { toast } from "@/hooks/use-toast";
import { AdminSidebar } from "@/components/AdminSidebar";
import { CardTile } from "@/components/CardTile";
import { CardForm } from "@/components/CardForm";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Plus, CreditCard, Link2, Download, Loader2 } from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<BusinessCard[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<BusinessCard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate("/admin");
      return;
    }
    loadCards();
  }, [navigate]);

  const loadCards = async () => {
    setLoading(true);
    const data = await getCards();
    setCards(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await deleteCard(id);
    await loadCards();
    toast({ title: "Card deleted" });
  };

  const handleEdit = (card: BusinessCard) => {
    setEditingCard(card);
    setFormOpen(true);
  };

  const handleCopyLink = (slug: string) => {
    navigator.clipboard.writeText(getCardUrl(slug));
    toast({ title: "Link copied to clipboard!" });
  };

  const stats = [
    { label: "Total Cards", value: cards.length, icon: CreditCard },
    { label: "Active Links", value: cards.length, icon: Link2 },
    { label: "Total Saves", value: "—", icon: Download },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background relative z-10">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border px-4">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
            <h2 className="ml-4 font-display text-xl text-foreground">Dashboard</h2>
            <button
              onClick={() => { setEditingCard(null); setFormOpen(true); }}
              className="ml-auto btn-gold-shimmer bg-primary text-primary-foreground font-body font-semibold px-4 py-2 rounded-md flex items-center gap-2 text-sm"
            >
              <Plus className="h-4 w-4" /> New Card
            </button>
          </header>

          <main className="flex-1 p-6 overflow-auto">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`animate-fade-up stagger-${i + 1} bg-card border border-border rounded-lg p-5 card-gold-glow`}
                >
                  <div className="flex items-center gap-3">
                    <s.icon className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground font-body text-sm">{s.label}</span>
                  </div>
                  <p className="mt-2 text-3xl font-display font-bold text-foreground">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Card Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-6 w-6 text-primary animate-spin" />
              </div>
            ) : cards.length === 0 ? (
              <div className="animate-fade-up stagger-4 text-center py-20">
                <p className="text-muted-foreground font-body">No cards yet. Create your first digital business card.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {cards.map((card, i) => (
                  <CardTile
                    key={card.id}
                    card={card}
                    index={i}
                    onEdit={() => handleEdit(card)}
                    onDelete={() => handleDelete(card.id)}
                    onCopyLink={() => handleCopyLink(card.slug)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <CardForm
        open={formOpen}
        onOpenChange={(open) => { setFormOpen(open); if (!open) setEditingCard(null); }}
        editingCard={editingCard}
        onSaved={loadCards}
      />
    </SidebarProvider>
  );
}
