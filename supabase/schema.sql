-- Create the business_cards table
CREATE TABLE IF NOT EXISTS public.business_cards (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    job_title TEXT,
    company TEXT NOT NULL,
    phone TEXT,
    country_code TEXT DEFAULT '+91',
    email TEXT,
    website TEXT,
    linkedin TEXT,
    twitter TEXT,
    instagram TEXT,
    whatsapp TEXT,
    street TEXT,
    city TEXT,
    state TEXT,
    country TEXT DEFAULT 'India',
    pincode TEXT,
    photo_url TEXT,
    brand_color TEXT DEFAULT '#c9a84c',
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Disable Row Level Security to allow anonymous inserts and reads (since the app has no user authentication for public cards)
ALTER TABLE public.business_cards DISABLE ROW LEVEL SECURITY;

-- Alternatively, if you prefer RLS enabled, you can run the following instead to allow public access:
-- ALTER TABLE public.business_cards ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow public read access" ON public.business_cards FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert access" ON public.business_cards FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update access" ON public.business_cards FOR UPDATE USING (true);
-- CREATE POLICY "Allow public delete access" ON public.business_cards FOR DELETE USING (true);
