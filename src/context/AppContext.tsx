import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole, Enquiry, EnquiryStatus, EnquiryPriority, ServiceItem } from '../types';
import { INITIAL_USERS, INITIAL_ENQUIRIES } from '../data/initialData';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  enquiries: Enquiry[];
  lastSyncTime: Date;
  refreshDataFromStorage: () => void;
  login: (email: string, password?: string) => { success: boolean; error?: string };
  register: (data: { name: string; email: string; password: string; organization: string; phone?: string }) => { success: boolean; error?: string };
  logout: () => void;
  addEnquiry: (data: {
    clientName: string;
    company: string;
    email: string;
    phone: string;
    serviceType: string;
    projectScope: string;
    priority: EnquiryPriority;
    message: string;
  }) => Enquiry;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  toggleEnquiryDone: (id: string) => void;
  deleteEnquiry: (id: string) => void;
  addEnquiryNote: (id: string, note: string) => void;
  deleteUser: (id: string) => { success: boolean; error?: string };
  toggleUserRole: (id: string) => { success: boolean; error?: string };
  isPortalOpen: boolean;
  setIsPortalOpen: (open: boolean) => void;
  openPortalInNewTab: () => void;
  isStandalonePortal: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;
  activeServiceForQuote: string;
  setActiveServiceForQuote: (serviceTitle: string) => void;
  selectedServiceModal: ServiceItem | null;
  setSelectedServiceModal: (service: ServiceItem | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'mit_users_prod_v2';
const ENQUIRIES_STORAGE_KEY = 'mit_enquiries_prod_v2';
const CURRENT_USER_KEY = 'mit_current_user_prod_v2';
const SYNC_CHANNEL_NAME = 'mit_cross_tab_sync_v2';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isStandalonePortal] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.search.includes('view=portal') || window.location.hash === '#portal';
    }
    return false;
  });

  const [lastSyncTime, setLastSyncTime] = useState<Date>(new Date());

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read users from localStorage:', e);
    }
    return INITIAL_USERS;
  });

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    try {
      const saved = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read enquiries from localStorage:', e);
    }
    return INITIAL_ENQUIRIES;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(CURRENT_USER_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read currentUser from localStorage:', e);
    }
    return null;
  });

  const [isPortalOpen, setIsPortalOpen] = useState(isStandalonePortal);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [activeServiceForQuote, setActiveServiceForQuote] = useState<string>('');
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);

  // Broadcast helper to notify other tabs/windows
  const broadcastChange = useCallback((type: 'ENQUIRIES' | 'USERS' | 'AUTH') => {
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        const bc = new BroadcastChannel(SYNC_CHANNEL_NAME);
        bc.postMessage({ type, timestamp: Date.now() });
        bc.close();
      }
    } catch (e) {
      // BroadcastChannel optional fallback
    }
  }, []);

  // Reload fresh data from localStorage
  const refreshDataFromStorage = useCallback(() => {
    try {
      const savedEnquiries = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (savedEnquiries) {
        setEnquiries(JSON.parse(savedEnquiries));
      }
      const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      }
      const savedUser = localStorage.getItem(CURRENT_USER_KEY);
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
      setLastSyncTime(new Date());
    } catch (e) {
      console.error('Error refreshing from localStorage:', e);
    }
  }, []);

  // Cross-tab synchronization via StorageEvent and BroadcastChannel
  useEffect(() => {
    const handleStorageEvent = (e: StorageEvent) => {
      if (
        e.key === ENQUIRIES_STORAGE_KEY || 
        e.key === USERS_STORAGE_KEY || 
        e.key === CURRENT_USER_KEY ||
        !e.key
      ) {
        refreshDataFromStorage();
      }
    };

    window.addEventListener('storage', handleStorageEvent);

    let channel: BroadcastChannel | null = null;
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.onmessage = () => {
          refreshDataFromStorage();
        };
      }
    } catch (e) {}

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
      if (channel) channel.close();
    };
  }, [refreshDataFromStorage]);

  // Sync users to storage
  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Failed to save users:', e);
    }
  }, [users]);

  // Sync enquiries to storage
  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
    } catch (e) {
      console.error('Failed to save enquiries:', e);
    }
  }, [enquiries]);

  // Sync currentUser to storage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch (e) {
      console.error('Failed to save currentUser:', e);
    }
  }, [currentUser]);

  const openPortalInNewTab = () => {
    // Flush current state to storage right before opening
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      }
    } catch (e) {}

    const portalUrl = `${window.location.origin}${window.location.pathname}?view=portal`;
    const newWindow = window.open(portalUrl, '_blank');
    
    // If pop-up is blocked in iframe/restricted browser, open the modal seamlessly so user is never stuck
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      setIsPortalOpen(true);
    }
  };

  const login = (email: string, password?: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    
    // Always check the latest user list from storage or state
    let currentUsers = users;
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) currentUsers = JSON.parse(saved);
    } catch (e) {}

    const found = currentUsers.find(u => u.email.toLowerCase() === trimmedEmail);

    if (!found) {
      return { success: false, error: 'User account not found. Please verify your email.' };
    }

    if (password && found.password && found.password !== password) {
      return { success: false, error: 'Invalid password. Please check your credentials.' };
    }

    setCurrentUser(found);
    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    } catch (e) {}
    broadcastChange('AUTH');
    setIsAuthModalOpen(false);
    return { success: true };
  };

  const register = (data: { name: string; email: string; password: string; organization: string; phone?: string }) => {
    const trimmedEmail = data.email.trim().toLowerCase();

    // Check existing
    let currentUsers = users;
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) currentUsers = JSON.parse(saved);
    } catch (e) {}

    if (currentUsers.some(u => u.email.toLowerCase() === trimmedEmail)) {
      return { success: false, error: 'An account with this email address already exists.' };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name.trim(),
      email: trimmedEmail,
      password: data.password,
      role: 'user',
      organization: data.organization.trim() || 'Client',
      phone: data.phone?.trim() || '',
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [newUser, ...currentUsers];
    setUsers(updatedUsers);
    setCurrentUser(newUser);

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    } catch (e) {}

    broadcastChange('USERS');
    broadcastChange('AUTH');
    setIsAuthModalOpen(false);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch (e) {}
    broadcastChange('AUTH');
    setIsPortalOpen(false);
  };

  const addEnquiry = (data: {
    clientName: string;
    company: string;
    email: string;
    phone: string;
    serviceType: string;
    projectScope: string;
    priority: EnquiryPriority;
    message: string;
  }) => {
    // Generate clean inquiry object
    const newEnquiry: Enquiry = {
      id: `ENQ-${Math.floor(100 + Math.random() * 900)}`,
      clientName: data.clientName.trim(),
      company: data.company.trim() || 'Individual Client',
      email: data.email.trim(),
      phone: data.phone.trim(),
      serviceType: data.serviceType || 'Cold Room Solutions',
      projectScope: data.projectScope.trim() || 'General Inquiry',
      priority: data.priority || 'standard',
      message: data.message.trim(),
      status: 'new',
      notes: [`Submitted on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`],
      createdAt: new Date().toISOString(),
    };

    // Read fresh from localStorage first to prevent overwriting parallel submissions!
    let existing: Enquiry[] = [];
    try {
      const saved = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (saved) {
        existing = JSON.parse(saved);
      } else {
        existing = enquiries;
      }
    } catch (e) {
      existing = enquiries;
    }

    const updatedEnquiries = [newEnquiry, ...existing.filter(e => e.id !== newEnquiry.id)];
    
    // Synchronously write to localStorage IMMEDIATELY
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updatedEnquiries));
    } catch (e) {
      console.error('Failed to write new enquiry to storage:', e);
    }

    // Update in-memory state
    setEnquiries(updatedEnquiries);
    setLastSyncTime(new Date());

    // Broadcast change to all open tabs and windows!
    broadcastChange('ENQUIRIES');

    return newEnquiry;
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries(prev => {
      const updated = prev.map(enq => (enq.id === id ? { ...enq, status } : enq));
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');
  };

  const toggleEnquiryDone = (id: string) => {
    setEnquiries(prev => {
      const updated = prev.map(enq => {
        if (enq.id === id) {
          const nextStatus: EnquiryStatus = enq.status === 'resolved' ? 'new' : 'resolved';
          return { ...enq, status: nextStatus };
        }
        return enq;
      });
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries(prev => {
      const updated = prev.filter(enq => enq.id !== id);
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');
  };

  const addEnquiryNote = (id: string, noteText: string) => {
    if (!noteText.trim()) return;
    const authorName = currentUser?.name || 'Technical Staff';
    const dateStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const formatted = `[${dateStr} - ${authorName}]: ${noteText.trim()}`;

    setEnquiries(prev => {
      const updated = prev.map(enq => {
        if (enq.id === id) {
          return {
            ...enq,
            notes: [...(enq.notes || []), formatted]
          };
        }
        return enq;
      });
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');
  };

  const deleteUser = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') {
      return { success: false, error: 'Only administrators can delete user accounts.' };
    }
    if (currentUser.id === id) {
      return { success: false, error: 'You cannot delete your own active administrator account.' };
    }
    if (id === 'usr-admin-1') {
      return { success: false, error: 'Primary administrator account cannot be deleted.' };
    }

    setUsers(prev => {
      const updated = prev.filter(u => u.id !== id);
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('USERS');
    return { success: true };
  };

  const toggleUserRole = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') {
      return { success: false, error: 'Only administrators can change roles.' };
    }
    if (currentUser.id === id) {
      return { success: false, error: 'You cannot revoke your own administrator role.' };
    }

    setUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === id) {
          const newRole: UserRole = u.role === 'admin' ? 'user' : 'admin';
          return { ...u, role: newRole };
        }
        return u;
      });
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('USERS');
    return { success: true };
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        enquiries,
        lastSyncTime,
        refreshDataFromStorage,
        login,
        register,
        logout,
        addEnquiry,
        updateEnquiryStatus,
        toggleEnquiryDone,
        deleteEnquiry,
        addEnquiryNote,
        deleteUser,
        toggleUserRole,
        isPortalOpen,
        setIsPortalOpen,
        openPortalInNewTab,
        isStandalonePortal,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        activeServiceForQuote,
        setActiveServiceForQuote,
        selectedServiceModal,
        setSelectedServiceModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
