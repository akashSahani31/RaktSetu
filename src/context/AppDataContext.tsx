import React, { createContext, useContext, useState } from 'react';
import {
  AppNotification,
  BloodRequest,
  Campaign,
  CommunityStory,
  DonorListing,
  Facility,
  RequestStatus,
  VolunteerTask,
} from '../types';
import { RaktSetuService } from '../services/raktsetuService';

interface AppDataContextValue {
  donors: DonorListing[];
  facilities: Facility[];
  requests: BloodRequest[];
  tasks: VolunteerTask[];
  campaigns: Campaign[];
  stories: CommunityStory[];
  notifications: AppNotification[];
  unreadCount: number;
  addRequest: (req: Omit<BloodRequest, 'id' | 'patientCode' | 'createdAt' | 'updatedAt' | 'timeline' | 'status' | 'matchedPotentialDonors' | 'nearbyBloodBanks' | 'volunteerAssigned'>) => BloodRequest;
  updateRequestStatus: (id: string, status: RequestStatus, note?: string) => void;
  toggleJoinTask: (taskId: string) => void;
  toggleRegisterCampaign: (campaignId: string) => void;
  addStory: (story: Omit<CommunityStory, 'id' | 'date' | 'status' | 'isDemo'>) => void;
  approveStory: (storyId: string) => void;
  removeStory: (storyId: string) => void;
  addFacility: (facility: Omit<Facility, 'id' | 'lastUpdated' | 'isDemo'>) => void;
  verifyFacility: (facilityId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (n: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [donors] = useState<DonorListing[]>(() => RaktSetuService.getDonors());
  const [facilities, setFacilities] = useState<Facility[]>(() => RaktSetuService.getFacilities());
  const [requests, setRequests] = useState<BloodRequest[]>(() => RaktSetuService.getRequests());
  const [tasks, setTasks] = useState<VolunteerTask[]>(() => RaktSetuService.getTasks());
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => RaktSetuService.getCampaigns());
  const [stories, setStories] = useState<CommunityStory[]>(() => RaktSetuService.getStories());
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    RaktSetuService.getNotifications()
  );

  const pushNotification: AppDataContextValue['pushNotification'] = (n) => {
    setNotifications((prev) => {
      const next: AppNotification[] = [
        {
          ...n,
          id: `ntf-${Date.now()}`,
          isRead: false,
          createdAt: 'Just now',
        },
        ...prev,
      ];
      RaktSetuService.saveNotifications(next);
      return next;
    });
  };

  const addRequest: AppDataContextValue['addRequest'] = (input) => {
    const code = Math.floor(4200 + Math.random() * 5000);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const newReq: BloodRequest = {
      ...input,
      id: `REQ-2026-${code}`,
      patientCode: `RS-PT-${code}`,
      status: 'awaiting_verification',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      matchedPotentialDonors: donors.filter((d) => d.bloodGroup === input.bloodGroup).length + 2,
      nearbyBloodBanks: Math.max(2, facilities.filter((f) => f.state === input.state).length),
      volunteerAssigned: input.isEmergency,
      timeline: [
        {
          status: 'submitted',
          timestamp: nowTime,
          note: 'Request submitted in Demo Mode. Sensitive info kept masked.',
        },
        {
          status: 'awaiting_verification',
          timestamp: nowTime,
          note: 'Queued for hospital/volunteer verification workflow.',
        },
      ],
      isDemo: true,
    };

    const next = [newReq, ...requests];
    setRequests(next);
    RaktSetuService.saveRequests(next);

    pushNotification({
      title: input.isEmergency ? `Demo SOS Logged (${input.bloodGroup})` : `Blood Request Logged (${input.bloodGroup})`,
      message: `${newReq.id} for ${input.city}. Demo tracking timeline created.`,
      category: input.isEmergency ? 'emergency' : 'match',
      actionUrl: '/emergency',
    });

    return newReq;
  };

  const updateRequestStatus = (id: string, status: RequestStatus, note?: string) => {
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const next = requests.map((r) => {
      if (r.id !== id) return r;
      return {
        ...r,
        status,
        updatedAt: new Date().toISOString(),
        timeline: [
          ...r.timeline,
          {
            status,
            timestamp: nowTime,
            note: note || `Status updated to ${status.replace('_', ' ')} (Admin/Demo action).`,
          },
        ],
      };
    });
    setRequests(next);
    RaktSetuService.saveRequests(next);
  };

  const toggleJoinTask = (taskId: string) => {
    const next = tasks.map((t) => {
      if (t.id !== taskId) return t;
      const joining = !t.joinedByCurrentUser;
      return {
        ...t,
        joinedByCurrentUser: joining,
        joinedVolunteers: Math.max(0, t.joinedVolunteers + (joining ? 1 : -1)),
      };
    });
    setTasks(next);
    RaktSetuService.saveTasks(next);
  };

  const toggleRegisterCampaign = (campaignId: string) => {
    const next = campaigns.map((c) => {
      if (c.id !== campaignId) return c;
      const reg = !c.registeredByCurrentUser;
      return {
        ...c,
        registeredByCurrentUser: reg,
        registeredCount: Math.max(0, c.registeredCount + (reg ? 1 : -1)),
      };
    });
    setCampaigns(next);
    RaktSetuService.saveCampaigns(next);
  };

  const addStory: AppDataContextValue['addStory'] = (story) => {
    const next: CommunityStory[] = [
      {
        ...story,
        id: `sty-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        status: 'pending',
        isDemo: true,
      },
      ...stories,
    ];
    setStories(next);
    RaktSetuService.saveStories(next);
  };

  const approveStory = (storyId: string) => {
    const next = stories.map((s) => (s.id === storyId ? { ...s, status: 'approved' as const } : s));
    setStories(next);
    RaktSetuService.saveStories(next);
  };

  const removeStory = (storyId: string) => {
    const next = stories.filter((s) => s.id !== storyId);
    setStories(next);
    RaktSetuService.saveStories(next);
  };

  const addFacility: AppDataContextValue['addFacility'] = (facility) => {
    const next: Facility[] = [
      {
        ...facility,
        id: `fac-${Date.now()}`,
        lastUpdated: 'Just added (Demo)',
        isDemo: true,
      },
      ...facilities,
    ];
    setFacilities(next);
    RaktSetuService.saveFacilities(next);
  };

  const verifyFacility = (facilityId: string) => {
    const next = facilities.map((f) =>
      f.id === facilityId ? { ...f, verificationStatus: 'verified' as const } : f
    );
    setFacilities(next);
    RaktSetuService.saveFacilities(next);
  };

  const markNotificationRead = (id: string) => {
    const next = notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    setNotifications(next);
    RaktSetuService.saveNotifications(next);
  };

  const markAllNotificationsRead = () => {
    const next = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(next);
    RaktSetuService.saveNotifications(next);
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <AppDataContext.Provider
      value={{
        donors,
        facilities,
        requests,
        tasks,
        campaigns,
        stories,
        notifications,
        unreadCount,
        addRequest,
        updateRequestStatus,
        toggleJoinTask,
        toggleRegisterCampaign,
        addStory,
        approveStory,
        removeStory,
        addFacility,
        verifyFacility,
        markNotificationRead,
        markAllNotificationsRead,
        pushNotification,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider');
  return ctx;
};
