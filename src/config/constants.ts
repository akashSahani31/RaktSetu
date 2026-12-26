import { BloodGroup, FacilityCategory, RequestStatus, VolunteerCategory } from '../types';

export const APP_CONFIG = {
  name: 'RaktSetu',
  tagline: 'Every Drop Connects. Every Connection Saves.',
  emergencyNumber: '112',
  ambulanceNumber: '108',
  isDemoMode: !(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY),
  eraktkoshUrl: 'https://www.eraktkosh.in',
  whoBloodSafetyUrl: 'https://www.who.int/health-topics/blood-transfusion-safety',
  nhpIndiaUrl: 'https://www.nhp.gov.in',
  nbtcsUrl: 'https://naco.gov.in/blood-transfusion-services-0',
};

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const BLOOD_GROUP_INFO: Record<
  BloodGroup,
  { shortNote: string; trait: string; accent: string; rarityLabel: string }
> = {
  'A+': {
    shortNote: 'One of the most frequently requested blood groups across Indian hospitals.',
    trait: 'Common Positive',
    accent: 'from-[#E63950]/25 to-[#240710]/60',
    rarityLabel: 'Common',
  },
  'A-': {
    shortNote: 'Lower population frequency; voluntary repeat donors help sustain reserves.',
    trait: 'Rare Negative',
    accent: 'from-[#FF355E]/25 to-[#240710]/60',
    rarityLabel: 'Uncommon',
  },
  'B+': {
    shortNote: 'Widely present across India and vital for routine and emergency care.',
    trait: 'Very Common',
    accent: 'from-[#C8102E]/25 to-[#240710]/60',
    rarityLabel: 'Very Common',
  },
  'B-': {
    shortNote: 'Less common Rh-negative group; advance donor networks make coordination easier.',
    trait: 'Rare Negative',
    accent: 'from-[#FF8FA3]/20 to-[#240710]/60',
    rarityLabel: 'Rare',
  },
  'AB+': {
    shortNote: 'Often sought for specialized platelet and plasma donation programs.',
    trait: 'Plasma Friendly',
    accent: 'from-[#E63950]/20 to-[#181820]/80',
    rarityLabel: 'Moderate',
  },
  'AB-': {
    shortNote: 'Among the rarest ABO/Rh combinations; coordinated registries are essential.',
    trait: 'Very Rare',
    accent: 'from-[#FF355E]/30 to-[#240710]/70',
    rarityLabel: 'Very Rare',
  },
  'O+': {
    shortNote: 'Consistently high demand in trauma, surgical, and maternity departments.',
    trait: 'High Demand',
    accent: 'from-[#E63950]/30 to-[#240710]/65',
    rarityLabel: 'Very Common',
  },
  'O-': {
    shortNote: 'Critically important in emergency settings. Clinical cross-matching is mandatory.',
    trait: 'Critical Reserve',
    accent: 'from-[#FF355E]/35 to-[#240710]/80',
    rarityLabel: 'Rare',
  },
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export const FACILITY_CATEGORIES: { value: FacilityCategory; label: string }[] = [
  { value: 'government_hospital', label: 'Government Hospital' },
  { value: 'private_hospital', label: 'Private Hospital' },
  { value: 'blood_bank', label: 'Registered Blood Bank' },
  { value: 'medical_college', label: 'Medical College' },
  { value: 'donation_centre', label: 'Donation Centre' },
  { value: 'healthcare_org', label: 'Healthcare Organization' },
];

export const VOLUNTEER_CATEGORIES: {
  value: VolunteerCategory;
  title: string;
  description: string;
}[] = [
  {
    value: 'emergency_coordinator',
    title: 'Emergency Coordinators',
    description: 'Help verify details, relay updates, and keep urgent blood requests moving calmly.',
  },
  {
    value: 'campaign_volunteer',
    title: 'Blood Donation Campaign Volunteers',
    description: 'Support registration desks, crowd flow, and donor refreshment at camps.',
  },
  {
    value: 'hospital_assistance',
    title: 'Hospital Assistance Volunteers',
    description: 'Guide families through hospital blood-bank desks and documentation steps.',
  },
  {
    value: 'community_awareness',
    title: 'Community Awareness Volunteers',
    description: 'Host college, workplace, and neighbourhood education sessions on voluntary donation.',
  },
  {
    value: 'donor_coordination',
    title: 'Donor Coordination Volunteers',
    description: 'Reach out to consenting donors during verified shortages with respectful privacy.',
  },
  {
    value: 'logistics_transport',
    title: 'Logistics & Transport Assistance',
    description: 'Help consenting donors reach registered donation centres safely during drives.',
  },
];

export const REQUEST_STATUS_ORDER: RequestStatus[] = [
  'submitted',
  'awaiting_verification',
  'verified',
  'matching',
  'connected',
  'fulfilled',
  'closed',
];

export const REQUEST_STATUS_LABELS: Record<RequestStatus, string> = {
  submitted: 'Submitted',
  awaiting_verification: 'Awaiting Verification',
  verified: 'Verified',
  matching: 'Matching',
  connected: 'Connected',
  fulfilled: 'Fulfilled',
  closed: 'Closed',
};
