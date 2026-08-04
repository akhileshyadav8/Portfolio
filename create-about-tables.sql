-- Create profile, education, and expertise tables
-- Run this in your Supabase SQL Editor

-- 1. Create public.profile table
CREATE TABLE IF NOT EXISTS public.profile (
    id TEXT PRIMARY KEY DEFAULT '1',
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    location TEXT,
    linkedin TEXT,
    github TEXT,
    instagram TEXT,
    bio TEXT NOT NULL,
    detailed_bio TEXT,
    career_goals TEXT,
    mission TEXT,
    stats_education TEXT,
    stats_specialization TEXT,
    stats_focus TEXT,
    stats_projects INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;

-- Create policies for profile
CREATE POLICY "Anyone can view profile" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Admins can manage profile" ON public.profile FOR ALL USING (
    auth.role() = 'authenticated' AND
    EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_roles.user_id = auth.uid() AND user_roles.role = 'admin'
    )
);

-- 2. Create public.education table
CREATE TABLE IF NOT EXISTS public.education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    year TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    sort_order INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;

-- Create policies for education
CREATE POLICY "Anyone can view education" ON public.education FOR SELECT USING (true);
CREATE POLICY "Admins can manage education" ON public.education FOR ALL USING (
    auth.role() = 'authenticated' AND
    EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_roles.user_id = auth.uid() AND user_roles.role = 'admin'
    )
);

-- 3. Create public.expertise table
CREATE TABLE IF NOT EXISTS public.expertise (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    sort_order INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.expertise ENABLE ROW LEVEL SECURITY;

-- Create policies for expertise
CREATE POLICY "Anyone can view expertise" ON public.expertise FOR SELECT USING (true);
CREATE POLICY "Admins can manage expertise" ON public.expertise FOR ALL USING (
    auth.role() = 'authenticated' AND
    EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_roles.user_id = auth.uid() AND user_roles.role = 'admin'
    )
);

-- 4. Seed Profile Data
INSERT INTO public.profile (
    id, name, title, email, phone, location, linkedin, github, instagram, 
    bio, detailed_bio, career_goals, mission, 
    stats_education, stats_specialization, stats_focus, stats_projects
) VALUES (
    '1',
    'Akhilesh Yadav',
    'Data Analyst | Machine Learning Engineer | NLP & Deep Learning Enthusiast',
    'yadavakhil766@gmail.com',
    '+91 7487850787',
    'Surat, Gujarat, India',
    'https://www.linkedin.com/in/akhilesh-yadav88/',
    'https://github.com/akhileshyadav8',
    'https://www.instagram.com/akhil_yadav972/',
    'Data Science postgraduate specializing in Data Analytics, Machine Learning, NLP, and Deep Learning. Passionate about building data-driven solutions using Python, SQL, Excel and Power BI to solve real-world problems.',
    'I am a Data Science postgraduate student and an aspiring Machine Learning Engineer. I specialize in applying statistical models and deep learning algorithms to solve real-world problems. My experience ranges from analyzing sales and ride data to predicting environmental trends like groundwater depletion, and designing interactive BI dashboards. I build clean, containerized workflows using FastAPI, Docker, and AWS.',
    'I aspire to work as a Data Analyst or Machine Learning Engineer, developing data-driven workflows, predictive models, and deep learning pipelines that solve complex challenges. My focus is on translating raw metrics and unstructured text into key operational insights.||With a background in both computer applications and advanced data science, I seek to combine software engineering practices with statistical modeling and neural networks to build robust analytical systems.',
    'To leverage statistics, predictive modeling, and business intelligence toolsets to streamline data pipelines and help organizations make highly informed decisions.||I value analytical rigor, clean and documented code, continuous learning, and the power of visualization to communicate complex findings effectively.',
    'M.Sc. Data Science',
    'Machine Learning & BI',
    'Deep Learning & NLP',
    5
) ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    title = EXCLUDED.title,
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    location = EXCLUDED.location,
    linkedin = EXCLUDED.linkedin,
    github = EXCLUDED.github,
    instagram = EXCLUDED.instagram,
    bio = EXCLUDED.bio,
    detailed_bio = EXCLUDED.detailed_bio,
    career_goals = EXCLUDED.career_goals,
    mission = EXCLUDED.mission,
    stats_education = EXCLUDED.stats_education,
    stats_specialization = EXCLUDED.stats_specialization,
    stats_focus = EXCLUDED.stats_focus,
    stats_projects = EXCLUDED.stats_projects;

-- 5. Seed Education Data
INSERT INTO public.education (id, year, title, description, sort_order)
VALUES
  (
    gen_random_uuid(),
    '2021 - 2024',
    'B.Sc. Computer Application (Mathematics)',
    'Veer Narmad South Gujarat University, Surat, Gujarat. Completed undergraduate studies in computer programming, database systems, software engineering, and core mathematics. Graduated with a CGPA of 7.42.',
    2
  ),
  (
    gen_random_uuid(),
    '2024 - 2026',
    'M.Sc. Data Science',
    'Chandigarh University, Mohali, Punjab. Pursuing advanced postgraduate studies in statistical modeling, machine learning, data cleaning, exploratory data analysis, and predictive analytics. Current CGPA of 8.30.',
    1
  );

-- 6. Seed Expertise Data
INSERT INTO public.expertise (id, title, description, sort_order)
VALUES
  (gen_random_uuid(), 'Machine Learning', 'Supervised and unsupervised learning, regression, classification, feature engineering, and model optimization', 1),
  (gen_random_uuid(), 'Deep Learning', 'Neural networks, CNNs, RNNs, and custom model architectures for complex datasets', 2),
  (gen_random_uuid(), 'Natural Language Processing (NLP)', 'Text classification, semantic search, language processing, and text analysis', 3),
  (gen_random_uuid(), 'Computer Vision', 'Image analysis, object detection, and visual data preprocessing pipelines', 4),
  (gen_random_uuid(), 'Data Analysis & BI', 'Exploratory Data Analysis (EDA), statistical modeling, and interactive dashboards in Power BI', 5),
  (gen_random_uuid(), 'Databases & APIs', 'Designing database structures (SQL/NoSQL) and building robust backend services using FastAPI', 6);

SELECT 'About & Profile database tables setup successfully!' as status;
