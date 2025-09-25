-- Hand of Giving Relief Program Database Schema
-- This file contains the complete database schema for the charity relief application

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret-here';

-- Create relief_applications table
CREATE TABLE IF NOT EXISTS public.relief_applications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    middle_name VARCHAR(50),
    last_name VARCHAR(50) NOT NULL,
    id_number VARCHAR(20) NOT NULL,
    displaced_place VARCHAR(200) NOT NULL,
    situation TEXT NOT NULL,
    documents JSONB,
    ip_address INET,
    browser_fingerprint VARCHAR(100),
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ip_submissions table for tracking submissions by IP
CREATE TABLE IF NOT EXISTS public.ip_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ip_address INET NOT NULL,
    browser_fingerprint VARCHAR(100),
    application_id UUID REFERENCES public.relief_applications(id),
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin_settings table for configuration
CREATE TABLE IF NOT EXISTS public.admin_settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default admin settings
INSERT INTO public.admin_settings (key, value, description) VALUES
    ('max_applications', '1000', 'Maximum number of applications allowed'),
    ('allow_multiple_submissions', 'false', 'Allow multiple submissions from same IP address')
ON CONFLICT (key) DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_relief_applications_submitted_at ON public.relief_applications(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_relief_applications_ip_address ON public.relief_applications(ip_address);
CREATE INDEX IF NOT EXISTS idx_ip_submissions_ip_address ON public.ip_submissions(ip_address);
CREATE INDEX IF NOT EXISTS idx_ip_submissions_submitted_at ON public.ip_submissions(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_settings_key ON public.admin_settings(key);

-- Enable Row Level Security (RLS)
ALTER TABLE public.relief_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for public access (applications can be inserted by anyone)
CREATE POLICY "Enable insert for applications" ON public.relief_applications
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable select for applications" ON public.relief_applications
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for ip_submissions" ON public.ip_submissions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable select for ip_submissions" ON public.ip_submissions
    FOR SELECT USING (true);

CREATE POLICY "Enable select for admin_settings" ON public.admin_settings
    FOR SELECT USING (true);

CREATE POLICY "Enable update for admin_settings" ON public.admin_settings
    FOR UPDATE USING (true);

CREATE POLICY "Enable insert for admin_settings" ON public.admin_settings
    FOR INSERT WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_relief_applications_updated_at 
    BEFORE UPDATE ON public.relief_applications 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_settings_updated_at 
    BEFORE UPDATE ON public.admin_settings 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create view for application statistics
CREATE OR REPLACE VIEW public.application_stats AS
SELECT 
    COUNT(*) as total_applications,
    COUNT(DISTINCT ip_address) as unique_ips,
    DATE_TRUNC('day', submitted_at) as submission_date,
    COUNT(*) FILTER (WHERE submitted_at >= NOW() - INTERVAL '24 hours') as applications_last_24h,
    COUNT(*) FILTER (WHERE submitted_at >= NOW() - INTERVAL '7 days') as applications_last_7d,
    COUNT(*) FILTER (WHERE submitted_at >= NOW() - INTERVAL '30 days') as applications_last_30d
FROM public.relief_applications
GROUP BY DATE_TRUNC('day', submitted_at)
ORDER BY submission_date DESC;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON public.relief_applications TO anon, authenticated;
GRANT ALL ON public.ip_submissions TO anon, authenticated;
GRANT ALL ON public.admin_settings TO anon, authenticated;
GRANT SELECT ON public.application_stats TO anon, authenticated;

-- Create function to check submission limits
CREATE OR REPLACE FUNCTION check_submission_limit(ip_addr INET)
RETURNS BOOLEAN AS $$
DECLARE
    submission_count INTEGER;
    allow_multiple BOOLEAN;
    max_apps INTEGER;
    current_apps INTEGER;
BEGIN
    -- Check if multiple submissions are allowed
    SELECT value::BOOLEAN INTO allow_multiple 
    FROM public.admin_settings 
    WHERE key = 'allow_multiple_submissions';
    
    -- If multiple submissions are allowed, return true
    IF allow_multiple THEN
        RETURN TRUE;
    END IF;
    
    -- Check if IP has already submitted
    SELECT COUNT(*) INTO submission_count
    FROM public.ip_submissions
    WHERE ip_address = ip_addr;
    
    -- If IP has already submitted and multiple not allowed, return false
    IF submission_count > 0 THEN
        RETURN FALSE;
    END IF;
    
    -- Check overall capacity
    SELECT value::INTEGER INTO max_apps
    FROM public.admin_settings
    WHERE key = 'max_applications';
    
    SELECT COUNT(*) INTO current_apps
    FROM public.relief_applications;
    
    -- If at capacity, return false
    IF current_apps >= max_apps THEN
        RETURN FALSE;
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission on the function
GRANT EXECUTE ON FUNCTION check_submission_limit(INET) TO anon, authenticated;

-- Add comments for documentation
COMMENT ON TABLE public.relief_applications IS 'Stores all relief program applications with personal information and documents';
COMMENT ON TABLE public.ip_submissions IS 'Tracks IP addresses and submission attempts to prevent duplicates';
COMMENT ON TABLE public.admin_settings IS 'Configuration settings for the admin dashboard and application limits';
COMMENT ON VIEW public.application_stats IS 'Provides statistical data about applications for dashboard reporting';
COMMENT ON FUNCTION check_submission_limit(INET) IS 'Checks if an IP address can submit a new application based on current settings';

-- Create sample data for testing (optional - remove in production)
-- INSERT INTO public.admin_settings (key, value, description) VALUES
--     ('test_mode', 'true', 'Enable test mode for development'),
--     ('notification_email', 'admin@handofgiving.org', 'Email for application notifications')
-- ON CONFLICT (key) DO NOTHING;
