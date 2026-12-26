export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type UserRole = 'donor' | 'requester' | 'volunteer' | 'hospital_admin' | 'admin';

export type UrgencyLevel = 'routine' | 'urgent' | 'critical';

export type RequestStatus =
  | 'submitted'
  | 'awaiting_verification'
  | 'verified'
  | 'matching'
  | 'connected'
  | 'fulfilled'
  | 'closed';

export type FacilityCategory =
  | 'government_hospital'
  | 'private_hospital'
  | 'blood_bank'
  | 'medical_college'
  | 'donation_centre'
  | 'healthcare_org';

export type VolunteerCategory =
  | 'emergency_coordinator'
  | 'campaign_volunteer'
  | 'hospital_assistance'
  | 'community_awareness'
  | 'donor_coordination'
  | 'logistics_transport';

export type LanguageCode =
  | 'en'
  | 'hi'
  | 'kn'
  | 'ta'
  | 'te'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'gu'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur';

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  region: string;
  fontClass?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneMasked: string;
  role: UserRole;
  bloodGroup?: BloodGroup;
  state: string;
  city: string;
  district?: string;
  pincode: string;
  verificationStatus: 'verified' | 'pending' | 'unverified';
  availabilityConfirmed?: boolean;
  lastUpdated: string;
  isDemo?: boolean;
  consentAcceptedAt?: string;
  privacySettings: {
    allowContactByVerified: boolean;
    showLocalityOnly: boolean;
    emailAlerts: boolean;
    pushAlerts: boolean;
  };
}

export interface DonorListing {
  id: string;
  displayName: string;
  bloodGroup: BloodGroup;
  state: string;
  city: string;
  locality: string;
  pincode: string;
  lat: number;
  lng: number;
  listingType: 'registered_potential' | 'recently_confirmed';
  verificationStatus: 'verified' | 'pending';
  lastConfirmedAt: string;
  totalRecordedDonations: number;
  preferredCentre: string;
  isDemo: true;
}

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  state: string;
  city: string;
  district: string;
  pincode: string;
  address: string;
  phone: string;
  website?: string;
  operatingHours: string;
  lat: number;
  lng: number;
  verificationStatus: 'verified' | 'pending';
  services: string[];
  bloodBankAvailable: boolean;
  eraktkoshAttribution?: string;
  inventorySample?: Record<BloodGroup, number>;
  lastUpdated: string;
  dataSource: string;
  isDemo: true;
}

export interface BloodRequest {
  id: string;
  patientCode: string;
  patientInitials: string;
  bloodGroup: BloodGroup;
  unitsRequired: number;
  hospitalName: string;
  hospitalLocation: string;
  state: string;
  city: string;
  pincode: string;
  requiredDate: string;
  urgency: UrgencyLevel;
  contactPersonMasked: string;
  notes?: string;
  status: RequestStatus;
  isEmergency: boolean;
  createdAt: string;
  updatedAt: string;
  matchedPotentialDonors: number;
  nearbyBloodBanks: number;
  volunteerAssigned: boolean;
  timeline: { status: RequestStatus; timestamp: string; note: string }[];
  isDemo?: boolean;
}

export interface VolunteerTask {
  id: string;
  title: string;
  category: VolunteerCategory;
  city: string;
  state: string;
  locality: string;
  urgency: UrgencyLevel;
  date: string;
  description: string;
  requiredVolunteers: number;
  joinedVolunteers: number;
  status: 'open' | 'active' | 'completed';
  joinedByCurrentUser?: boolean;
  isDemo: true;
}

export interface Campaign {
  id: string;
  title: string;
  organizer: string;
  state: string;
  city: string;
  venue: string;
  date: string;
  time: string;
  description: string;
  targetDonors: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'approved';
  registeredByCurrentUser?: boolean;
  isDemo: true;
}

export interface CommunityStory {
  id: string;
  title: string;
  authorLabel: string;
  city: string;
  state: string;
  category: 'story' | 'awareness' | 'announcement';
  excerpt: string;
  date: string;
  consentNote: string;
  status: 'approved' | 'pending';
  isDemo: true;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: 'emergency' | 'match' | 'volunteer' | 'campaign' | 'account' | 'verification';
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface DonationRecord {
  id: string;
  date: string;
  facilityName: string;
  city: string;
  component: string;
  status: 'verified' | 'pending_facility_confirmation';
}
