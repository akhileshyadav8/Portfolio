import { motion } from "framer-motion";
import { GraduationCap, Target, Lightbulb, Rocket } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import PageWrapper from "@/components/PageWrapper";
import SectionHeading from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolioData";

const defaultEducation = [
  { 
    year: "2021 - 2024", 
    title: "B.Sc. Computer Application (Mathematics)", 
    desc: "Veer Narmad South Gujarat University, Surat, Gujarat. Completed undergraduate studies in computer programming, database systems, software engineering, and core mathematics. Graduated with a CGPA of 7.42.", 
  },
  { 
    year: "2024 - 2026", 
    title: "M.Sc. Data Science", 
    desc: "Chandigarh University, Mohali, Punjab. Pursuing advanced postgraduate studies in statistical modeling, machine learning, data cleaning, exploratory data analysis, and predictive analytics. Current CGPA of 8.30.", 
  },
];

const defaultExpertise = [
  { title: "Machine Learning", desc: "Supervised and unsupervised learning, regression, classification, feature engineering, and model optimization" },
  { title: "Deep Learning", desc: "Neural networks, CNNs, RNNs, and custom model architectures for complex datasets" },
  { title: "Natural Language Processing (NLP)", desc: "Text classification, semantic search, language processing, and text analysis" },
  { title: "Computer Vision", desc: "Image analysis, object detection, and visual data preprocessing pipelines" },
  { title: "Data Analysis & BI", desc: "Exploratory Data Analysis (EDA), statistical modeling, and interactive dashboards in Power BI" },
  { title: "Databases & APIs", desc: "Designing database structures (SQL/NoSQL) and building robust backend services using FastAPI" },
];

const defaultCareerGoals = [
  "I aspire to work as a Data Analyst or Machine Learning Engineer, developing data-driven workflows, predictive models, and deep learning pipelines that solve complex challenges. My focus is on translating raw metrics and unstructured text into key operational insights.",
  "With a background in both computer applications and advanced data science, I seek to combine software engineering practices with statistical modeling and neural networks to build robust analytical systems."
];

const defaultMission = [
  "To leverage statistics, predictive modeling, and business intelligence toolsets to streamline data pipelines and help organizations make highly informed decisions.",
  "I value analytical rigor, clean and documented code, continuous learning, and the power of visualization to communicate complex findings effectively."
];

const About = () => {
  const { data: profile } = useQuery({
    queryKey: ["public-profile"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return null;
      try {
        const { data, error } = await supabase
          .from("profile")
          .select("*")
          .eq("id", "1")
          .maybeSingle();
        if (error) throw error;
        return data;
      } catch (err) {
        return null;
      }
    }
  });

  const { data: education } = useQuery({
    queryKey: ["public-education"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return defaultEducation;
      try {
        const { data, error } = await supabase
          .from("education")
          .select("*")
          .order("sort_order");
        if (error) throw error;
        if (!data || data.length === 0) return defaultEducation;
        return data.map(item => ({
          year: item.year,
          title: item.title,
          desc: item.description
        }));
      } catch (err) {
        return defaultEducation;
      }
    },
    initialData: defaultEducation
  });

  const { data: expertise } = useQuery({
    queryKey: ["public-expertise"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return defaultExpertise;
      try {
        const { data, error } = await supabase
          .from("expertise")
          .select("*")
          .order("sort_order");
        if (error) throw error;
        if (!data || data.length === 0) return defaultExpertise;
        return data.map(item => ({
          title: item.title,
          desc: item.description
        }));
      } catch (err) {
        return defaultExpertise;
      }
    },
    initialData: defaultExpertise
  });

  // Extract paragraphs
  const detailedBio = profile?.detailed_bio || portfolioData.profile.detailedBio;
  const careerGoals = profile?.career_goals 
    ? profile.career_goals.split("||") 
    : defaultCareerGoals;
  const mission = profile?.mission 
    ? profile.mission.split("||") 
    : defaultMission;

  return (
    <PageWrapper>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="About Me" subtitle="Passionate about transforming complex data into actionable insights" />

          {/* Detailed Bio Intro Card */}
          <div className="glass-card rounded-xl p-8 mb-16 max-w-4xl mx-auto">
            <h3 className="text-xl font-display font-semibold text-foreground mb-4">Biography</h3>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              {detailedBio}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <Target className="text-primary" size={20} /> Career Goals
              </h3>
              {careerGoals.map((paragraph, idx) => (
                <p key={idx} className="text-muted-foreground leading-relaxed mb-4 text-sm">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <Lightbulb className="text-primary" size={20} /> Mission
              </h3>
              {mission.map((paragraph, idx) => (
                <p key={idx} className="text-muted-foreground leading-relaxed mb-4 text-sm">
                  {paragraph}
                </p>
              ))}
            </motion.div>
          </div>

          {/* Timeline */}
          <SectionHeading title="Education" subtitle="My academic journey in Computer Application and Data Science" />
          <div className="max-w-2xl mx-auto space-y-8">
            {education?.map((item, i) => {
              const Icon = i % 2 === 0 ? GraduationCap : Rocket;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={18} />
                    </div>
                    {i < (education?.length || 0) - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                  </div>
                  <div className="pb-8">
                    <span className="text-xs text-primary font-medium">{item.year}</span>
                    <h4 className="text-lg font-display font-semibold text-foreground mt-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Expertise */}
          <div className="mt-20 max-w-5xl mx-auto">
            <SectionHeading title="Areas of Expertise" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {expertise?.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-xl p-5 hover:border-primary/30 transition-colors"
                >
                  <h4 className="font-display font-semibold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;
