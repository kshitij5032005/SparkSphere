import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AppState, TestResult } from '@/types';
import { SAMPLE_ATHLETE } from '@/data/mockData';

interface AppContextType extends AppState {
  setUser: (user: User | null) => void;
  setLanguage: (lang: 'en' | 'hi' | 'mr') => void;
  addPendingUpload: (result: TestResult) => void;
  removePendingUpload: (id: string) => void;
  clearPendingUploads: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [language, setLanguage] = useState<'en' | 'hi' | 'mr'>('en');
  const [pendingUploads, setPendingUploads] = useState<TestResult[]>([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load saved data from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('sparksphere_user');
    const savedLanguage = localStorage.getItem('sparksphere_language');
    const savedPending = localStorage.getItem('sparksphere_pending');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedLanguage) {
      setLanguage(savedLanguage as 'en' | 'hi' | 'mr');
    }
    if (savedPending) {
      setPendingUploads(JSON.parse(savedPending));
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('sparksphere_user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sparksphere_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('sparksphere_pending', JSON.stringify(pendingUploads));
  }, [pendingUploads]);

  const addPendingUpload = (result: TestResult) => {
    setPendingUploads(prev => [...prev, result]);
  };

  const removePendingUpload = (id: string) => {
    setPendingUploads(prev => prev.filter(r => r.id !== id));
  };

  const clearPendingUploads = () => {
    setPendingUploads([]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isOnline,
        language,
        pendingUploads,
        setUser,
        setLanguage,
        addPendingUpload,
        removePendingUpload,
        clearPendingUploads
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};