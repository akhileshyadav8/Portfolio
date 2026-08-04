import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Briefcase, Plus, Pencil, Trash2, X, Save } from "lucide-react";

interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  sort_order: number;
}

const emptyItem = {
  title: "",
  description: "",
  sort_order: 1,
};

const AdminExpertise = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ExpertiseItem | null>(null);
  const [form, setForm] = useState(emptyItem);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["public-expertise"] });
  };

  const { data: expertise, isLoading } = useQuery({
    queryKey: ["public-expertise"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("expertise")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as ExpertiseItem[];
    },
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        title: form.title,
        description: form.description,
        sort_order: Number(form.sort_order),
      };

      if (editing) {
        const { error } = await supabase
          .from("expertise")
          .update(payload)
          .eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("expertise")
          .insert([payload]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      invalidateAll();
      toast({ title: editing ? "Expertise domain updated" : "Expertise domain created" });
      closeForm();
    },
    onError: (e: Error) => {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("expertise").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      invalidateAll();
      toast({ title: "Expertise domain deleted" });
    },
  });

  const openEdit = (item: ExpertiseItem) => {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description,
      sort_order: item.sort_order,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm(emptyItem);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Briefcase className="text-primary" size={24} />
          <h1 className="text-2xl font-display font-bold text-foreground font-semibold">Areas of Expertise</h1>
        </div>
        <button
          onClick={() => {
            closeForm();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95 transition-opacity"
        >
          <Plus size={16} /> Add Expertise Domain
        </button>
      </div>

      {showForm && (
        <div className="glass-card rounded-xl p-6 mb-6">
          <div className="flex justify-between mb-4">
            <h2 className="font-display font-semibold text-foreground">{editing ? "Edit" : "New"} Expertise Domain</h2>
            <button onClick={closeForm}><X size={18} className="text-muted-foreground hover:text-foreground" /></button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save.mutate();
            }}
            className="grid md:grid-cols-2 gap-4"
          >
            <div className="flex flex-col md:col-span-2">
              <label className="text-xs text-muted-foreground font-medium mb-1">Expertise Title</label>
              <input placeholder="e.g. Deep Learning" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none" />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="text-xs text-muted-foreground font-medium mb-1">Description / Core Skills Included</label>
              <textarea placeholder="e.g. Neural networks, CNNs, RNNs..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1">Sort Order</label>
              <input type="number" placeholder="1" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none" />
            </div>
            <div className="md:col-span-2 flex gap-2 pt-2">
              <button type="submit" disabled={save.isPending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90">
                <Save size={14} />
                {save.isPending ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={closeForm} className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm hover:bg-secondary/80">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-4 py-3">Expertise Title</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3 w-16">Order</th>
              <th className="px-4 py-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">Loading expertise domains...</td>
              </tr>
            )}
            {expertise?.map((item) => (
              <tr key={item.id} className="border-b border-border/50 hover:bg-secondary/50">
                <td className="px-4 py-3 text-foreground font-medium whitespace-nowrap">{item.title}</td>
                <td className="px-4 py-3 text-muted-foreground max-w-sm truncate">{item.description}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.sort_order}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button onClick={() => openEdit(item)} className="text-muted-foreground hover:text-primary" title="Edit"><Pencil size={15} /></button>
                  <button onClick={() => del.mutate(item.id)} className="text-muted-foreground hover:text-destructive" title="Delete"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {!isLoading && (!expertise || expertise.length === 0) && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No expertise domains added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminExpertise;
