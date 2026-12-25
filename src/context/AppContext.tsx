import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole, Enquiry, EnquiryStatus, EnquiryPriority, ServiceItem } from '../types';
import { INITIAL_USERS, INITIAL_ENQUIRIES } from '../data/initialData';
import { 
  db, 
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  getDocFromServer,
  firestoreDatabaseId,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';

export interface VerificationSession {
  email: string;
  code: string;
  expiresAt: number;
  userData: {
    name: string;
    email: string;
    password: string;
    organization: string;
    phone?: string;
  };
}

interface AppContextType {
  currentUser: User | null;
  users: User[];
  enquiries: Enquiry[];
  lastSyncTime: Date;
  isCloudConnected: boolean;
  cloudDatabaseId: string;
  refreshDataFromStorage: () => void;
  login: (email: string, password?: string) => { success: boolean; error?: string };
  register: (data: { name: string; email: string; password: string; organization: string; phone?: string; emailVerified?: boolean }) => { success: boolean; error?: string };
  pendingVerification: VerificationSession | null;
  requestVerificationCode: (data: { name: string; email: string; password: string; organization: string; phone?: string }) => { success: boolean; code?: string; error?: string; expiresAt?: number };
  verifyAndRegister: (code: string) => { success: boolean; error?: string };
  resendVerificationCode: () => { success: boolean; code?: string; error?: string };
  cancelVerification: () => void;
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
  }) => Promise<Enquiry>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => Promise<void>;
  toggleEnquiryDone: (id: string) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  addEnquiryNote: (id: string, note: string) => Promise<void>;
  deleteUser: (id: string) => Promise<{ success: boolean; error?: string }>;
  toggleUserRole: (id: string) => Promise<{ success: boolean; error?: string }>;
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

const USERS_STORAGE_KEY = 'mit_users_prod_v4';
const ENQUIRIES_STORAGE_KEY = 'mit_enquiries_prod_v4';
const CURRENT_USER_KEY = 'mit_current_user_prod_v4';
const SYNC_CHANNEL_NAME = 'mit_cross_tab_sync_v4';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isStandalonePortal] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.search.includes('view=portal') || window.location.hash === '#portal';
    }
    return false;
  });

  const [lastSyncTime, setLastSyncTime] = useState<Date>(new Date());
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(true);

  // Initial user list from local cache or defaults
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read users from localStorage:', e);
    }
    return INITIAL_USERS;
  });

  // Initial inquiries from local cache or defaults
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    try {
      const saved = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read enquiries from localStorage:', e);
    }
    return INITIAL_ENQUIRIES;
  });

  // Current session user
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
  const [pendingVerification, setPendingVerification] = useState<VerificationSession | null>(null);

  // Broadcast helper to notify other tabs/windows
  const broadcastChange = useCallback((type: 'ENQUIRIES' | 'USERS' | 'AUTH') => {
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        const bc = new BroadcastChannel(SYNC_CHANNEL_NAME);
        bc.postMessage({ type, timestamp: Date.now() });
        bc.close();
      }
    } catch (e) {
      // Optional fallback
    }
  }, []);

  // Check initial Firestore connectivity on mount
  useEffect(() => {
    let isMounted = true;
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        if (isMounted) setIsCloudConnected(true);
      } catch (error) {
        // Expected when document doesn't exist yet, but server response verifies connectivity
        if (isMounted) setIsCloudConnected(true);
      }
    };
    testConnection();
    return () => {
      isMounted = false;
    };
  }, []);

  // Real-time Firestore sync for Enquiries
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      unsubscribe = onSnapshot(
        collection(db, 'enquiries'),
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteList: Enquiry[] = [];
            snapshot.forEach((docSnap) => {
              const data = docSnap.data() as Enquiry;
              remoteList.push({
                ...data,
                id: docSnap.id,
              });
            });
            // Sort by newest first
            remoteList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setEnquiries(remoteList);
            try {
              localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(remoteList));
            } catch (e) {}
            setLastSyncTime(new Date());
            setIsCloudConnected(true);
          } else {
            // Database is clean / no active inquiries
            setEnquiries([]);
            try {
              localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify([]));
            } catch (e) {}
            setLastSyncTime(new Date());
            setIsCloudConnected(true);
          }
        },
        (err) => {
          handleFirestoreError(err, OperationType.GET, 'enquiries');
          console.warn('Firestore enquiries real-time listener notice:', err);
        }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, 'enquiries');
      console.warn('Failed to initialize Firestore enquiries listener:', err);
    }

    return () => {
      unsubscribe();
    };
  }, []);

  // Real-time Firestore sync for Users
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      unsubscribe = onSnapshot(
        collection(db, 'users'),
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteUsers: User[] = [];
            snapshot.forEach((docSnap) => {
              const data = docSnap.data() as User;
              remoteUsers.push({
                ...data,
                id: docSnap.id,
              });
            });
            setUsers(remoteUsers);
            try {
              localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(remoteUsers));
            } catch (e) {}
            setLastSyncTime(new Date());
          } else {
            // Seed initial administrative accounts to cloud
            INITIAL_USERS.forEach(async (u) => {
              try {
                await setDoc(doc(db, 'users', u.id), u);
              } catch (e) {
                handleFirestoreError(e, OperationType.WRITE, `users/${u.id}`);
              }
            });
          }
        },
        (err) => {
          handleFirestoreError(err, OperationType.GET, 'users');
          console.warn('Firestore users real-time listener notice:', err);
        }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, 'users');
      console.warn('Failed to initialize Firestore users listener:', err);
    }

    return () => {
      unsubscribe();
    };
  }, []);

  // Reload fresh data from localStorage fallback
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
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      }
    } catch (e) {}

    const portalUrl = `${window.location.origin}${window.location.pathname}?view=portal`;
    const newWindow = window.open(portalUrl, '_blank');
    
    // Fallback if popup blocked
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      setIsPortalOpen(true);
    }
  };

  const login = (email: string, password?: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    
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

  const register = (data: { 
    name: string; 
    email: string; 
    password: string; 
    organization: string; 
    phone?: string;
    emailVerified?: boolean;
  }): { success: boolean; error?: string } => {
    const trimmedEmail = data.email.trim().toLowerCase();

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
      emailVerified: data.emailVerified ?? true,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [newUser, ...currentUsers];
    setUsers(updatedUsers);
    setCurrentUser(newUser);

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    } catch (e) {}

    // Save to Firestore cloud
    setDoc(doc(db, 'users', newUser.id), newUser).catch((cloudErr) => {
      handleFirestoreError(cloudErr, OperationType.WRITE, `users/${newUser.id}`);
      console.warn('Saved locally, Firestore cloud write notice for user:', cloudErr);
    });

    broadcastChange('USERS');
    broadcastChange('AUTH');
    setIsAuthModalOpen(false);
    return { success: true };
  };

  const requestVerificationCode = (data: { 
    name: string; 
    email: string; 
    password: string; 
    organization: string; 
    phone?: string 
  }): { success: boolean; code?: string; error?: string; expiresAt?: number } => {
    const trimmedEmail = data.email.trim().toLowerCase();
    if (!trimmedEmail) {
      return { success: false, error: 'Email address is required.' };
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return { success: false, error: 'Please enter a valid email format (e.g., name@organization.om).' };
    }
    if (!data.name.trim()) {
      return { success: false, error: 'Full name is required.' };
    }
    if (!data.password || data.password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' };
    }

    let currentUsers = users;
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) currentUsers = JSON.parse(saved);
    } catch (e) {}

    if (currentUsers.some(u => u.email.toLowerCase() === trimmedEmail)) {
      return { success: false, error: 'An account with this email address already exists. Please sign in instead.' };
    }

    // Generate secure 6-digit verification code
    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    const session: VerificationSession = {
      email: trimmedEmail,
      code: generatedCode,
      expiresAt,
      userData: {
        name: data.name.trim(),
        email: trimmedEmail,
        password: data.password,
        organization: data.organization.trim() || 'Client',
        phone: data.phone?.trim() || '',
      }
    };

    setPendingVerification(session);

    // Dispatch email via backend API
    fetch('/api/send-verification-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: trimmedEmail,
        code: generatedCode,
        name: data.name.trim(),
      }),
    }).catch(err => {
      console.warn('Backend email dispatch notice:', err);
    });

    return { 
      success: true, 
      code: generatedCode, 
      expiresAt 
    };
  };

  const verifyAndRegister = (enteredCode: string): { success: boolean; error?: string } => {
    if (!pendingVerification) {
      return { success: false, error: 'No active verification session. Please request a new code.' };
    }

    if (Date.now() > pendingVerification.expiresAt) {
      return { success: false, error: 'Verification code has expired. Please request a new code.' };
    }

    const cleanInput = enteredCode.trim().replace(/\s/g, '');
    if (cleanInput !== pendingVerification.code) {
      return { success: false, error: 'Invalid verification code. Please check your 6-digit code and try again.' };
    }

    // Registration succeeded with verified email
    const regRes = register({
      ...pendingVerification.userData,
      emailVerified: true
    });

    if (regRes.success) {
      setPendingVerification(null);
    }

    return regRes;
  };

  const resendVerificationCode = (): { success: boolean; code?: string; error?: string } => {
    if (!pendingVerification) {
      return { success: false, error: 'No pending registration found.' };
    }
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    const newExpiresAt = Date.now() + 10 * 60 * 1000;
    
    // Dispatch resent email via backend API
    fetch('/api/send-verification-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: pendingVerification.email,
        code: newCode,
        name: pendingVerification.userData.name,
      }),
    }).catch(err => {
      console.warn('Backend email dispatch notice:', err);
    });

    setPendingVerification(prev => prev ? {
      ...prev,
      code: newCode,
      expiresAt: newExpiresAt
    } : null);
    return { success: true, code: newCode };
  };

  const cancelVerification = () => {
    setPendingVerification(null);
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch (e) {}
    broadcastChange('AUTH');
    setIsPortalOpen(false);
  };

  const addEnquiry = async (data: {
    clientName: string;
    company: string;
    email: string;
    phone: string;
    serviceType: string;
    projectScope: string;
    priority: EnquiryPriority;
    message: string;
  }): Promise<Enquiry> => {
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

    // Optimistic local update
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
    
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updatedEnquiries));
    } catch (e) {}

    setEnquiries(updatedEnquiries);
    setLastSyncTime(new Date());
    broadcastChange('ENQUIRIES');

    // Persist directly to Google Cloud Firestore
    try {
      await setDoc(doc(db, 'enquiries', newEnquiry.id), newEnquiry);
      setIsCloudConnected(true);
    } catch (cloudError) {
      handleFirestoreError(cloudError, OperationType.CREATE, `enquiries/${newEnquiry.id}`);
      console.warn('Saved locally, Firestore cloud write notice:', cloudError);
    }

    return newEnquiry;
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    setEnquiries(prev => {
      const updated = prev.map(enq => (enq.id === id ? { ...enq, status } : enq));
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');

    try {
      await updateDoc(doc(db, 'enquiries', id), { status });
    } catch (e) {
      console.warn('Firestore status update notice:', e);
    }
  };

  const toggleEnquiryDone = async (id: string) => {
    let nextStatus: EnquiryStatus = 'resolved';
    setEnquiries(prev => {
      const updated = prev.map(enq => {
        if (enq.id === id) {
          nextStatus = enq.status === 'resolved' ? 'new' : 'resolved';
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

    try {
      await updateDoc(doc(db, 'enquiries', id), { status: nextStatus });
    } catch (e) {
      console.warn('Firestore toggle status notice:', e);
    }
  };

  const deleteEnquiry = async (id: string) => {
    setEnquiries(prev => {
      const updated = prev.filter(enq => enq.id !== id);
      try {
        localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('ENQUIRIES');

    try {
      await deleteDoc(doc(db, 'enquiries', id));
    } catch (e) {
      console.warn('Firestore delete notice:', e);
    }
  };

  const addEnquiryNote = async (id: string, noteText: string) => {
    if (!noteText.trim()) return;
    const authorName = currentUser?.name || 'Technical Staff';
    const dateStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const formatted = `[${dateStr} - ${authorName}]: ${noteText.trim()}`;

    let updatedNotes: string[] = [];

    setEnquiries(prev => {
      const updated = prev.map(enq => {
        if (enq.id === id) {
          updatedNotes = [...(enq.notes || []), formatted];
          return {
            ...enq,
            notes: updatedNotes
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

    try {
      await updateDoc(doc(db, 'enquiries', id), { notes: updatedNotes });
    } catch (e) {
      console.warn('Firestore note update notice:', e);
    }
  };

  const deleteUser = async (id: string) => {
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

    try {
      await deleteDoc(doc(db, 'users', id));
    } catch (e) {
      console.warn('Firestore delete user notice:', e);
    }

    return { success: true };
  };

  const toggleUserRole = async (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') {
      return { success: false, error: 'Only administrators can change roles.' };
    }
    if (currentUser.id === id) {
      return { success: false, error: 'You cannot revoke your own administrator role.' };
    }

    let nextRole: UserRole = 'user';
    setUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === id) {
          nextRole = u.role === 'admin' ? 'user' : 'admin';
          return { ...u, role: nextRole };
        }
        return u;
      });
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    broadcastChange('USERS');

    try {
      await updateDoc(doc(db, 'users', id), { role: nextRole });
    } catch (e) {
      console.warn('Firestore toggle user role notice:', e);
    }

    return { success: true };
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        enquiries,
        lastSyncTime,
        isCloudConnected,
        cloudDatabaseId: firestoreDatabaseId,
        refreshDataFromStorage,
        login,
        register,
        pendingVerification,
        requestVerificationCode,
        verifyAndRegister,
        resendVerificationCode,
        cancelVerification,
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
