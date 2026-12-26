-- ============================================================
-- RaktSetu — Supabase PostgreSQL Schema & RLS Policies
-- Aligned with India DPDP Act privacy principles
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ENUMS
CREATE TYPE user_role AS ENUM ('donor', 'requester', 'volunteer', 'hospital_admin', 'admin');
CREATE TYPE blood_group_enum AS ENUM ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-');
CREATE TYPE request_status AS ENUM (
  'submitted',
  'awaiting_verification',
  'verified',
  'matching',
  'connected',
  'fulfilled',
  'closed'
);
CREATE TYPE urgency_level AS ENUM ('routine', 'urgent', 'critical');
CREATE TYPE facility_category AS ENUM (
  'government_hospital',
  'private_hospital',
  'blood_bank',
  'medical_college',
  'donation_centre',
  'healthcare_org'
);
CREATE TYPE verification_status AS ENUM ('unverified', 'pending', 'verified', 'rejected');

-- 1. USERS (profile extension linked to auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role user_role NOT NULL DEFAULT 'donor',
  state TEXT,
  city TEXT,
  district TEXT,
  pincode TEXT,
  verification verification_status NOT NULL DEFAULT 'unverified',
  is_suspended BOOLEAN NOT NULL DEFAULT FALSE,
  consent_accepted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. USER PREFERENCES
CREATE TABLE public.user_preferences (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL DEFAULT 'en',
  allow_contact_by_verified BOOLEAN NOT NULL DEFAULT TRUE,
  show_phone_after_consent BOOLEAN NOT NULL DEFAULT FALSE,
  email_alerts BOOLEAN NOT NULL DEFAULT TRUE,
  sms_alerts BOOLEAN NOT NULL DEFAULT FALSE,
  push_alerts BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. DONOR PROFILES
CREATE TABLE public.donor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  blood_group blood_group_enum NOT NULL,
  date_of_birth DATE,
  gender TEXT,
  preferred_location TEXT,
  availability_preference TEXT DEFAULT 'on_request',
  last_availability_confirmed_at TIMESTAMPTZ,
  last_donated_at DATE,
  total_verified_donations INTEGER NOT NULL DEFAULT 0,
  contact_consent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. VOLUNTEER PROFILES
CREATE TABLE public.volunteer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  categories TEXT[] NOT NULL DEFAULT '{}',
  service_area TEXT,
  availability TEXT DEFAULT 'weekends',
  skills TEXT,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  completed_tasks INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. HOSPITALS & HEALTHCARE FACILITIES
CREATE TABLE public.hospitals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category facility_category NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT,
  pincode TEXT,
  official_address TEXT NOT NULL,
  phone TEXT,
  website TEXT,
  operating_hours TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  services TEXT[] DEFAULT '{}',
  data_source TEXT NOT NULL DEFAULT 'RaktSetu Demo / Directory Submission',
  verification verification_status NOT NULL DEFAULT 'pending',
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. BLOOD BANKS (linked optionally to a hospital)
CREATE TABLE public.blood_banks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hospital_id UUID REFERENCES public.hospitals(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  eraktkosh_ref_id TEXT,
  license_number TEXT,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  pincode TEXT,
  official_address TEXT NOT NULL,
  phone TEXT,
  component_facility BOOLEAN DEFAULT FALSE,
  availability_source TEXT NOT NULL DEFAULT 'Manual / Official Partner API',
  inventory_json JSONB,
  inventory_updated_at TIMESTAMPTZ,
  verification verification_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. BLOOD REQUESTS (sensitive patient info protected via RLS)
CREATE TABLE public.blood_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  patient_display_code TEXT NOT NULL,
  patient_name_private TEXT NOT NULL,
  blood_group blood_group_enum NOT NULL,
  units_required INTEGER NOT NULL CHECK (units_required BETWEEN 1 AND 20),
  hospital_name TEXT NOT NULL,
  hospital_location TEXT NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  pincode TEXT,
  required_date DATE NOT NULL,
  urgency urgency_level NOT NULL DEFAULT 'urgent',
  contact_person_private TEXT NOT NULL,
  contact_phone_private TEXT NOT NULL,
  additional_notes TEXT,
  status request_status NOT NULL DEFAULT 'submitted',
  is_emergency BOOLEAN NOT NULL DEFAULT FALSE,
  verified_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. DONATION RECORDS (verified only by healthcare facility or admin)
CREATE TABLE public.donation_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  facility_id UUID REFERENCES public.hospitals(id) ON DELETE SET NULL,
  blood_group blood_group_enum NOT NULL,
  donated_at DATE NOT NULL,
  component_type TEXT DEFAULT 'Whole Blood',
  verification verification_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. CAMPAIGNS
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organizer TEXT NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  venue TEXT NOT NULL,
  event_date DATE NOT NULL,
  description TEXT NOT NULL,
  target_donors INTEGER DEFAULT 100,
  registered_count INTEGER DEFAULT 0,
  moderation_status verification_status NOT NULL DEFAULT 'pending',
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. VOLUNTEER TASKS
CREATE TABLE public.volunteer_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  urgency urgency_level NOT NULL DEFAULT 'routine',
  event_date DATE NOT NULL,
  description TEXT NOT NULL,
  required_count INTEGER NOT NULL DEFAULT 1,
  assigned_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open',
  related_request_id UUID REFERENCES public.blood_requests(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. NOTIFICATIONS
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'system',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  action_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. COMMUNITY POSTS / STORIES
CREATE TABLE public.community_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  author_label TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'story',
  city TEXT,
  consent_verified BOOLEAN NOT NULL DEFAULT FALSE,
  moderation_status verification_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. VERIFICATION RECORDS
CREATE TABLE public.verification_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  method TEXT NOT NULL,
  status verification_status NOT NULL DEFAULT 'pending',
  reviewer_id UUID REFERENCES public.users(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. AUDIT LOGS
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.users(id),
  action TEXT NOT NULL,
  target_table TEXT,
  target_id UUID,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX idx_donor_blood_group ON public.donor_profiles(blood_group);
CREATE INDEX idx_users_location ON public.users(state, city, pincode);
CREATE INDEX idx_requests_search ON public.blood_requests(blood_group, state, city, status);
CREATE INDEX idx_hospitals_location ON public.hospitals(state, city, category);
CREATE INDEX idx_notifications_user ON public.notifications(user_id, is_read);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Users can read/update only their own record
CREATE POLICY "Users read own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Publicly readable verified directory records
CREATE POLICY "Public read verified hospitals" ON public.hospitals FOR SELECT USING (verification = 'verified');
CREATE POLICY "Public read verified blood banks" ON public.blood_banks FOR SELECT USING (verification = 'verified');
CREATE POLICY "Public read approved campaigns" ON public.campaigns FOR SELECT USING (moderation_status = 'verified');
CREATE POLICY "Public read approved stories" ON public.community_posts FOR SELECT USING (moderation_status = 'verified' AND consent_verified = TRUE);

-- Sensitive user-owned records
CREATE POLICY "Own preferences" ON public.user_preferences FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Own donor profile" ON public.donor_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Own volunteer profile" ON public.volunteer_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Own donations" ON public.donation_records FOR SELECT USING (auth.uid() = donor_id);
CREATE POLICY "Own notifications" ON public.notifications FOR ALL USING (auth.uid() = user_id);

-- Blood requests: requester sees their own full record; public view should use a sanitized RPC/view omitting private fields
CREATE POLICY "Requester manages own requests" ON public.blood_requests FOR ALL USING (auth.uid() = requester_id);
