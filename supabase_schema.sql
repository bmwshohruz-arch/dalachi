
-- ==========================================================
-- 1. FOYDALANUVCHI PROFILLARI (Profiles)
-- ==========================================================
DROP POLICY IF EXISTS "profiles_select_policy" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_policy" ON public.profiles;

CREATE POLICY "profiles_select_policy" ON public.profiles 
FOR SELECT USING (true);

CREATE POLICY "profiles_update_policy" ON public.profiles 
FOR UPDATE USING (auth.uid() = id);

-- ==========================================================
-- 2. MAHSULOTLAR (Products)
-- ==========================================================
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS harvest_date DATE DEFAULT CURRENT_DATE,
ADD COLUMN IF NOT EXISTS min_order_kg FLOAT DEFAULT 1,
ADD COLUMN IF NOT EXISTS name_ru TEXT,
ADD COLUMN IF NOT EXISTS is_organic BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS rating FLOAT DEFAULT 5.0,
ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}';

-- ==========================================================
-- 3. SAYT SOZLAMALARI (Site Settings)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to site_settings"
ON public.site_settings FOR SELECT
USING (true);

CREATE POLICY "Allow authenticated users to manage site_settings"
ON public.site_settings FOR ALL
USING (auth.role() = 'authenticated');

NOTIFY pgrst, 'reload schema';
