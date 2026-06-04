-- Create custom enum types if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'painting_status') THEN
        CREATE TYPE painting_status AS ENUM ('draft', 'published', 'reserved', 'collected', 'archived');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'offer_status') THEN
        CREATE TYPE offer_status AS ENUM ('pending', 'approved', 'rejected');
    END IF;
END
$$;

-- Create update trigger function for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create paintings table
CREATE TABLE IF NOT EXISTS paintings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    year INTEGER,
    medium TEXT,
    dimensions TEXT,
    thought TEXT,
    story TEXT,
    status painting_status NOT NULL DEFAULT 'draft',
    image_url TEXT NOT NULL,
    detail_image_url TEXT,
    og_image_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Trigger for updating paintings timestamp
DROP TRIGGER IF EXISTS trigger_update_paintings_updated_at ON paintings;
CREATE TRIGGER trigger_update_paintings_updated_at
    BEFORE UPDATE ON paintings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Create offers table
CREATE TABLE IF NOT EXISTS offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    painting_id UUID NOT NULL REFERENCES paintings(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    amount NUMERIC NOT NULL CHECK (amount > 0),
    message TEXT,
    status offer_status NOT NULL DEFAULT 'pending',
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create reflections table
CREATE TABLE IF NOT EXISTS reflections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    painting_id UUID NOT NULL REFERENCES paintings(id) ON DELETE CASCADE,
    name TEXT,
    email TEXT,
    reflection TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create subscribers table
CREATE TABLE IF NOT EXISTS subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT,
    email TEXT UNIQUE NOT NULL CHECK (email ~* '^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create admin_users table (optional helper mapping table)
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create site_content table for custom homepage texts
CREATE TABLE IF NOT EXISTS site_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Trigger for site_content updated_at
DROP TRIGGER IF EXISTS trigger_update_site_content_updated_at ON site_content;
CREATE TRIGGER trigger_update_site_content_updated_at
    BEFORE UPDATE ON site_content
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Seed initial site content if it doesn't exist
INSERT INTO site_content (key, value)
VALUES 
('hero_headline', 'A collection of thoughts, stories and paintings.'),
('hero_sub', 'Meenaja Morris'),
('artist_bio', 'Words and thoughts shape us into the form we live as. If such simplicity is what life requires to be beautiful, then why do otherwise.'),
('global_thought', 'A random thought. A brush stroke. A story. That''s usually how it starts.'),
('collector_activity_override', '')
ON CONFLICT (key) DO NOTHING;

-----------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-----------------------------------------

-- Enable RLS on all tables
ALTER TABLE paintings ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reflections ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- 1. Paintings policies
CREATE POLICY "Public read access for published paintings" 
    ON paintings FOR SELECT 
    USING (status IN ('published', 'reserved', 'collected'));

CREATE POLICY "Admin full access on paintings" 
    ON paintings FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-- 2. Offers policies
CREATE POLICY "Public insert access for offers" 
    ON offers FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Admin full access on offers" 
    ON offers FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-- 3. Reflections policies
CREATE POLICY "Public insert access for reflections" 
    ON reflections FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Admin full access on reflections" 
    ON reflections FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-- 4. Subscribers policies
CREATE POLICY "Public insert access for subscribers" 
    ON subscribers FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Admin full access on subscribers" 
    ON subscribers FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-- 5. Admin Users policies
CREATE POLICY "Admin full access on admin_users" 
    ON admin_users FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-- 6. Site Content policies
CREATE POLICY "Public read access for site_content" 
    ON site_content FOR SELECT 
    USING (true);

CREATE POLICY "Admin full access on site_content" 
    ON site_content FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);

-----------------------------------------
-- STORAGE BUCKETS AND POLICIES SETUP
-----------------------------------------

-- 1. Create paintings bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('paintings', 'paintings', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Storage Policies for paintings bucket
CREATE POLICY "Public read access for paintings bucket"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'paintings');

CREATE POLICY "Admin upload access for paintings bucket"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'paintings');

CREATE POLICY "Admin update access for paintings bucket"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (bucket_id = 'paintings');

CREATE POLICY "Admin delete access for paintings bucket"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'paintings');
