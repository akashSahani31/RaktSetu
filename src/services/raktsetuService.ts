import { APP_CONFIG } from '../config/constants';
import {
  DEMO_CAMPAIGNS,
  DEMO_DONORS,
  DEMO_FACILITIES,
  DEMO_NOTIFICATIONS,
  DEMO_REQUESTS,
  DEMO_STORIES,
  DEMO_VOLUNTEER_TASKS,
} from '../data/demoData';
import {
  AppNotification,
  BloodRequest,
  Campaign,
  CommunityStory,
  DonorListing,
  Facility,
  VolunteerTask,
} from '../types';

/**
 * RaktSetu Backend-Ready Service Layer
 *
 * When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured,
 * each method can be wired directly to Supabase tables defined in
 * supabase/schema.sql. In Demo Mode, data is persisted locally and
 * explicitly marked as sample data.
 *
 * NOTE on External Integrations:
 * - e-RaktKosh / Rakt Kosh: Only use official authorized APIs or datasets.
 *   Never scrape protected endpoints.
 * - WHO: Used strictly for official health education & blood safety links,
 *   never as a live Indian blood inventory source.
 */

const STORAGE_KEYS = {
  requests: 'raktsetu_demo_requests_v1',
  tasks: 'raktsetu_demo_tasks_v1',
  campaigns: 'raktsetu_demo_campaigns_v1',
  stories: 'raktsetu_demo_stories_v1',
  notifications: 'raktsetu_demo_notifications_v1',
  facilities: 'raktsetu_demo_facilities_v1',
};

function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export const RaktSetuService = {
  mode: APP_CONFIG.isDemoMode ? 'demo' : 'supabase',

  // Donors (directory search)
  getDonors(): DonorListing[] {
    return DEMO_DONORS;
  },

  // Hospitals & Blood Banks (directory)
  getFacilities(): Facility[] {
    return readStore(STORAGE_KEYS.facilities, DEMO_FACILITIES);
  },
  saveFacilities(list: Facility[]) {
    writeStore(STORAGE_KEYS.facilities, list);
  },

  // Blood Requests
  getRequests(): BloodRequest[] {
    return readStore(STORAGE_KEYS.requests, DEMO_REQUESTS);
  },
  saveRequests(list: BloodRequest[]) {
    writeStore(STORAGE_KEYS.requests, list);
  },

  // Volunteer Tasks
  getTasks(): VolunteerTask[] {
    return readStore(STORAGE_KEYS.tasks, DEMO_VOLUNTEER_TASKS);
  },
  saveTasks(list: VolunteerTask[]) {
    writeStore(STORAGE_KEYS.tasks, list);
  },

  // Campaigns
  getCampaigns(): Campaign[] {
    return readStore(STORAGE_KEYS.campaigns, DEMO_CAMPAIGNS);
  },
  saveCampaigns(list: Campaign[]) {
    writeStore(STORAGE_KEYS.campaigns, list);
  },

  // Community Stories
  getStories(): CommunityStory[] {
    return readStore(STORAGE_KEYS.stories, DEMO_STORIES);
  },
  saveStories(list: CommunityStory[]) {
    writeStore(STORAGE_KEYS.stories, list);
  },

  // Notifications
  getNotifications(): AppNotification[] {
    return readStore(STORAGE_KEYS.notifications, DEMO_NOTIFICATIONS);
  },
  saveNotifications(list: AppNotification[]) {
    writeStore(STORAGE_KEYS.notifications, list);
  },

  // Integration-ready external resource metadata
  getOfficialIntegrations() {
    return [
      {
        id: 'eraktkosh',
        name: 'e-RaktKosh (Govt. of India)',
        status: 'Integration-Ready (Official Link)',
        purpose: 'Official blood-bank discovery & authorized availability datasets.',
        url: APP_CONFIG.eraktkoshUrl,
        note: 'No live scraping. Connect only via approved APIs or public datasets.',
      },
      {
        id: 'nhp',
        name: 'National Health Portal / State Directories',
        status: 'Reference Attribution',
        purpose: 'Government hospital directories and verified healthcare listings.',
        url: APP_CONFIG.nhpIndiaUrl,
        note: 'Facility records in this preview are clearly marked sample entries.',
      },
      {
        id: 'who',
        name: 'World Health Organization (WHO)',
        status: 'Educational Resource Only',
        purpose: 'Blood donation awareness, donor safety, and transfusion education.',
        url: APP_CONFIG.whoBloodSafetyUrl,
        note: 'WHO is NOT a real-time Indian blood inventory or donor-matching network.',
      },
    ];
  },

  // Geolocation helper requiring explicit user action
  requestUserLocation(): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported on this device.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => reject(err),
        { enableHighAccuracy: false, timeout: 10000 }
      );
    });
  },
};

// Simple distance calculator (Haversine km)
export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}
