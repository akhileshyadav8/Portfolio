import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { User, Save, Linkedin, Github, Instagram, Phone, Mail, MapPin, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const AdminProfile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    instagram: "",
    bio: "",
    detailed_bio: "",
    career_goals: "",
    mission: "",
    stats_education: "",
    stats_specialization: "",
    stats_focus: "",
    stats_projects: 0,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase
          .from("profile")
          .select("*")
          .eq("id", "1")
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setForm({
            name: data.name || "",
            title: data.title || "",
            email: data.email || "",
            phone: data.phone || "",
            location: data.location || "",
            linkedin: data.linkedin || "",
            github: data.github || "",
            instagram: data.instagram || "",
            bio: data.bio || "",
            detailed_bio: data.detailed_bio || "",
            career_goals: (data.career_goals || "").replace(/\|\|/g, "\n\n"),
            mission: (data.mission || "").replace(/\|\|/g, "\n\n"),
            stats_education: data.stats_education || "",
            stats_specialization: data.stats_specialization || "",
            stats_focus: data.stats_focus || "",
            stats_projects: data.stats_projects || 0,
          });
        } else {
          // Initialize with static fallback data
          const p = portfolioData.profile;
          setForm({
            name: p.name,
            title: p.title,
            email: p.email,
            phone: p.phone,
            location: p.location,
            linkedin: p.linkedin,
            github: p.github,
            instagram: p.instagram,
            bio: p.bio,
            detailed_bio: p.detailedBio,
            career_goals: "I aspire to work as a Data Analyst or Machine Learning Engineer, developing data-driven workflows, predictive models, and deep learning pipelines that solve complex challenges. My focus is on translating raw metrics and unstructured text into key operational insights.\n\nWith a background in both computer applications and advanced data science, I seek to combine software engineering practices with statistical modeling and neural networks to build robust analytical systems.",
            mission: "To leverage statistics, predictive modeling, and business intelligence toolsets to streamline data pipelines and help organizations make highly informed decisions.\n\nI value analytical rigor, clean and documented code, continuous learning, and the power of visualization to communicate complex findings effectively.",
            stats_education: p.stats.education,
            stats_specialization: p.stats.specialization,
            stats_focus: p.stats.focus,
            stats_projects: p.stats.projects,
          });
        }
      } catch (err) {
        console.error("Error loading profile:", err);
        toast({ title: "Error loading profile data", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        id: "1",
        name: form.name,
        title: form.title,
        email: form.email,
        phone: form.phone,
        location: form.location,
        linkedin: form.linkedin,
        github: form.github,
        instagram: form.instagram,
        bio: form.bio,
        detailed_bio: form.detailed_bio,
        career_goals: form.career_goals.trim().replace(/\n\n+/g, "||"),
        mission: form.mission.trim().replace(/\n\n+/g, "||"),
        stats_education: form.stats_education,
        stats_specialization: form.stats_specialization,
        stats_focus: form.stats_focus,
        stats_projects: Number(form.stats_projects),
      };

      const { error } = await supabase
        .from("profile")
        .upsert(payload, { onConflict: "id" });

      if (error) throw error;
      toast({ title: "Profile updated successfully!" });
    } catch (err: any) {
      console.error("Error saving profile:", err);
      toast({ title: "Failed to update profile", description: err.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center text-muted-foreground py-8">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <User className="text-primary" size={24} />
        <h1 className="text-2xl font-display font-bold text-foreground font-semibold">Home & About Page Settings</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Core Info */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 border-b border-border/50 pb-2">Home Page Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Full Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Professional Tagline / Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Short Bio (Home Page Intro)</label>
              <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} required rows={3} className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        {/* About Info */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 border-b border-border/50 pb-2">About Page Details</h2>
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">About Me (Detailed Biography)</label>
              <textarea value={form.detailed_bio} onChange={(e) => setForm({ ...form, detailed_bio: e.target.value })} required rows={4} className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Career Goals (Use double line breaks for new paragraphs)</label>
              <textarea value={form.career_goals} onChange={(e) => setForm({ ...form, career_goals: e.target.value })} required rows={4} className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Mission (Use double line breaks for new paragraphs)</label>
              <textarea value={form.mission} onChange={(e) => setForm({ ...form, mission: e.target.value })} required rows={4} className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 border-b border-border/50 pb-2">Home Page Stats Grid</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Education Stat</label>
              <input value={form.stats_education} onChange={(e) => setForm({ ...form, stats_education: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Specialization Stat</label>
              <input value={form.stats_specialization} onChange={(e) => setForm({ ...form, stats_specialization: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Core Focus Stat</label>
              <input value={form.stats_focus} onChange={(e) => setForm({ ...form, stats_focus: e.target.value })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs text-muted-foreground font-medium mb-1.5">Projects Count Stat</label>
              <input type="number" value={form.stats_projects} onChange={(e) => setForm({ ...form, stats_projects: Number(e.target.value) })} required className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        {/* Contact & Socials */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 border-b border-border/50 pb-2">Contact details & Social Media Links</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Mail className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">Email address</label>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">Phone Number</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">LinkedIn URL</label>
                <input value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Github className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">GitHub URL</label>
                <input value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Instagram className="text-muted-foreground shrink-0" size={16} />
              <div className="flex-grow flex flex-col">
                <label className="text-[10px] text-muted-foreground font-medium mb-0.5">Instagram URL</label>
                <input value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground text-xs focus:outline-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50">
            <Save size={16} />
            {saving ? "Saving changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProfile;
