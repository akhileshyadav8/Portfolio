-- Seed portfolio data into projects, skills, and certifications tables
-- Run this in your Supabase SQL Editor

-- 1. Ensure projects table has iframe_url column for the Spotify Dashboard
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS iframe_url TEXT;

-- 2. Clear existing entries to prevent duplication (safe for new databases)
TRUNCATE public.projects CASCADE;
TRUNCATE public.skills CASCADE;
TRUNCATE public.certifications CASCADE;

-- 3. Seed Projects
INSERT INTO public.projects (id, title, description, tags, technologies, github_url, demo_url, iframe_url, published, sort_order)
VALUES 
  (
    gen_random_uuid(), 
    'Punjab Groundwater Depletion Analysis and Prediction', 
    'Analyzed 10,000+ groundwater records across 23 districts of Punjab from 1994–2024 to identify depletion trends. Developed regression models to forecast groundwater levels for 2025–2030 with ~91% prediction accuracy. Built an interactive Streamlit dashboard with temporal and geospatial visualizations for trend analysis.', 
    ARRAY['Machine Learning', 'Streamlit', 'Python', 'Data Science'], 
    ARRAY['Python', 'Scikit-Learn', 'Streamlit', 'Pandas', 'Matplotlib'], 
    'https://github.com/akhileshyadav8/Punjab-Groundwater-Depletion-Analysis-and-Prediction', 
    NULL, 
    NULL, 
    TRUE, 
    1
  ),
  (
    gen_random_uuid(), 
    'Spotify Analytics PowerBI Dashboard', 
    'Built a dynamic and interactive Power BI dashboard analyzing Spotify streaming history and music catalog. Engineered data modeling and DAX measures to track listening hours, top artists, genre distributions, and song popularity over time, providing valuable behavioral and music preference insights.', 
    ARRAY['Power BI', 'Data Analytics', 'Music Analytics'], 
    ARRAY['Power BI', 'DAX', 'Power Query', 'Excel'], 
    'https://github.com/akhileshyadav8/Spotify-Analytics-PowerBI-Dashboard', 
    NULL, 
    'https://app.powerbi.com/view?r=eyJrIjoiYTMxNjFjNmItZmE0Zi00Nzc4LTgwNzItODlhMDhhM2ZmZDk2IiwidCI6IjM0YmQ4YmVkLTJhYzEtNDFhZS05ZjA4LTRlMGEzZjExNzA2YyJ9', 
    TRUE, 
    2
  ),
  (
    gen_random_uuid(), 
    'Walmart Sales Analysis', 
    'Used SQL queries and Python to analyze sales transactions and identify revenue trends, customer behavior, and top performing product categories. Built an interactive Power BI dashboard with KPIs, sales trends, and business intelligence insights for regional performance analysis. Performed data cleaning and exploratory analysis to support business-focused decision making.', 
    ARRAY['Data Analytics', 'Power BI', 'SQL', 'Python'], 
    ARRAY['SQL', 'Python', 'Power BI', 'Pandas'], 
    'https://github.com/akhileshyadav8/Walmart-Analysis-Python-SQL-PowerBI', 
    NULL, 
    NULL, 
    TRUE, 
    3
  ),
  (
    gen_random_uuid(), 
    'Uber Rides Analysis', 
    'Performed exploratory data analysis to identify peak hours, demand patterns, and ride usage trends. Created visualizations using Matplotlib and Seaborn to analyze time-based ride distribution patterns.', 
    ARRAY['EDA', 'Python', 'Data Analytics'], 
    ARRAY['Python', 'Pandas', 'Matplotlib', 'Seaborn'], 
    'https://github.com/akhileshyadav8/Uber-Rides-Analysis', 
    NULL, 
    NULL, 
    TRUE, 
    4
  ),
  (
    gen_random_uuid(), 
    'Amazon Prime Video PowerBi Dashboard', 
    'Designed an interactive Power BI dashboard analyzing Amazon Prime Video content catalog. Cleaned and structured the dataset to present distributions of content type (movies vs TV shows), content ratings, release year trends, and genre heatmaps to uncover platform catalog statistics.', 
    ARRAY['Power BI', 'Data Visualization', 'Content Analytics'], 
    ARRAY['Power BI', 'DAX', 'Data Cleaning'], 
    'https://github.com/akhileshyadav8/Amazon-Prime-Video-PowerBi-Dashboard', 
    NULL, 
    NULL, 
    TRUE, 
    5
  );

-- 4. Seed Skills
INSERT INTO public.skills (id, name, category, proficiency, icon_name, sort_order)
VALUES
  (gen_random_uuid(), 'Python', 'Programming', 95, 'Code', 1),
  (gen_random_uuid(), 'Machine Learning', 'Data Science', 88, 'Brain', 2),
  (gen_random_uuid(), 'Deep Learning', 'Data Science', 82, 'Brain', 3),
  (gen_random_uuid(), 'Natural Language Processing (NLP)', 'Data Science', 80, 'Brain', 4),
  (gen_random_uuid(), 'Computer Vision', 'Data Science', 78, 'Brain', 5),
  (gen_random_uuid(), 'Feature Engineering', 'Data Science', 85, 'Brain', 6),
  (gen_random_uuid(), 'Exploratory Data Analysis (EDA)', 'Data Science', 95, 'Brain', 7),
  (gen_random_uuid(), 'Pandas & NumPy', 'Data Science', 93, 'Brain', 8),
  (gen_random_uuid(), 'Matplotlib & Seaborn', 'Data Science', 90, 'Brain', 9),
  (gen_random_uuid(), 'Scikit-Learn', 'Data Science', 85, 'Brain', 10),
  (gen_random_uuid(), 'Statistical Modeling', 'Data Science', 85, 'Brain', 11),
  (gen_random_uuid(), 'SQL (MySQL, MongoDB)', 'Tools', 90, 'Database', 12),
  (gen_random_uuid(), 'Power BI', 'Tools', 90, 'Database', 13),
  (gen_random_uuid(), 'Streamlit', 'Tools', 88, 'Database', 14),
  (gen_random_uuid(), 'Git & GitHub', 'Tools', 85, 'Database', 15),
  (gen_random_uuid(), 'Excel Dashboarding', 'Tools', 85, 'Database', 16),
  (gen_random_uuid(), 'AWS EC2 Deployment', 'Tools', 75, 'Database', 17),
  (gen_random_uuid(), 'FastAPI & Pydantic', 'MLOps', 80, 'Settings', 18),
  (gen_random_uuid(), 'Docker Containerization', 'MLOps', 78, 'Settings', 19);

-- 5. Seed Certifications
INSERT INTO public.certifications (id, title, institution, completion_date, verification_url, image_url, sort_order)
VALUES
  (gen_random_uuid(), 'Complete Data Science, Machine Learning, DL, NLP Bootcamp', 'Udemy', '2026', 'https://www.udemy.com/certificate/UC-6fd2726c-7038-46e7-86d3-0369ac091520/', NULL, 1),
  (gen_random_uuid(), 'IBM Data Analyst Professional Certificate', 'Coursera', '2026', 'https://www.coursera.org/account/accomplishments/specialization/certificate/FQ0EJDEH69B2', NULL, 2),
  (gen_random_uuid(), 'SQL (Advanced)', 'HackerRank', '2025', 'https://www.hackerrank.com/certificates/82d07ffa52a3', NULL, 3),
  (gen_random_uuid(), 'Introduction to MS Excel', 'Simplilearn', '2025', 'https://simpli-web.app.link/e/lVACAq4C04b', NULL, 4),
  (gen_random_uuid(), 'Python for Beginners', 'Simplilearn', '2025', 'https://simpli-web.app.link/e/zQkOVnbD04b', NULL, 5),
  (gen_random_uuid(), 'Business Intelligence Tool: Power BI', 'Veer Narmad South Gujarat University', '2025', 'https://drive.google.com/file/d/1aUPR6wpA960u4CCXV77MRT0B08YYx1LE/view', NULL, 6);

SELECT 'Portfolio database seeding completed successfully!' as status;
