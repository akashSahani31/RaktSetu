import React, { createContext, useContext, useState } from 'react';
import { BloodGroup, UserProfile, UserRole } from '../types';

const AUTH_STORAGE_KEY = 'raktsetu_demo_user_v1';

interface AuthContextValue {
  user: UserProfile | null;
  loginDemo: (params: {
    email: string;
    fullName?: string;
    role?: UserRole;
    bloodGroup?: BloodGroup;
    city?: string;
    state?: string;
    pincode?: string;
  }) => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  deleteAccount: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loginDemo: () => {},
  logout: () => {},
  updateProfile: () => {},
  deleteAccount: () => {},
  switchRole: () => {},
});

const loadInitialUser = (): UserProfile | null => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(loadInitialUser);

  const persist = (next: UserProfile | null) => {
    setUser(next);
    if (next) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const loginDemo: AuthContextValue['loginDemo'] = ({
    email,
    fullName,
    role = 'donor',
    bloodGroup = 'O+',
    city = 'Bengaluru',
    state = 'Karnataka',
    pincode = '560038',
  }) => {
    const profile: UserProfile = {
      id: `demo-usr-${Date.now()}`,
      fullName: fullName || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      phoneMasked: '+91 ••••• •4210',
      role,
      bloodGroup,
      state,
      city,
      pincode,
      verificationStatus: 'pending',
      availabilityConfirmed: true,
      lastUpdated: new Date().toLocaleDateString('en-IN'),
      isDemo: true,
      consentAcceptedAt: new Date().toISOString(),
      privacySettings: {
        allowContactByVerified: true,
        showLocalityOnly: true,
        emailAlerts: true,
        pushAlerts: true,
      },
    };
    persist(profile);
  };

  const logout = () => persist(null);

  const updateProfile = (patch: Partial<UserProfile>) => {
    if (!user) return;
    persist({
      ...user,
      ...patch,
      privacySettings: patch.privacySettings
        ? { ...user.privacySettings, ...patch.privacySettings }
        : user.privacySettings,
      lastUpdated: new Date().toLocaleDateString('en-IN'),
    });
  };

  const switchRole = (role: UserRole) => {
    if (!user) return;
    persist({ ...user, role });
  };

  const deleteAccount = () => {
    persist(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginDemo, logout, updateProfile, deleteAccount, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
