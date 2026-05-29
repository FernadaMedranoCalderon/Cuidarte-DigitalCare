import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Activity, AppNotification, Medication, User } from '@/types';

type AppContextValue = {
  user: User | null;
  setUser: (user: User | null) => void;
  appearance: AppearanceSettings;
  setAppearance: React.Dispatch<React.SetStateAction<AppearanceSettings>>;
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  medications: Medication[];
  setMedications: React.Dispatch<React.SetStateAction<Medication[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  addNotification: (message: string, type?: AppNotification['type']) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export type AppearanceSettings = {
  textSize: 'normal' | 'large' | 'xlarge';
  contrast: 'normal' | 'high';
};

const today = new Date();

const initialActivities: Activity[] = [
  {
    id: '1',
    title: 'Tomar medicamento',
    description: 'Losartán 50mg',
    date: today,
    time: '08:00',
    type: 'medication',
    completed: false,
    evidenceRequired: 'button',
    repeat: 'daily',
  },
  {
    id: '2',
    title: 'Cita con cardiólogo',
    description: 'Consulta de seguimiento',
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
    time: '10:00',
    type: 'appointment',
    completed: false,
    evidenceRequired: 'photo',
    repeat: 'none',
  },
];

const initialMedications: Medication[] = [
  {
    id: '1',
    name: 'Losartán',
    dosage: '50mg',
    frequency: 'Diario',
    timing: 'before',
    times: ['08:00', '20:00'],
    stock: 15,
    minStock: 5,
  },
];

const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'success',
    message: 'María completó: Tomar medicamento',
    time: 'Hace 5 min',
    read: false,
  },
  {
    id: 'n2',
    type: 'alert',
    message: 'Actividad pendiente: Cita médica',
    time: 'Hace 15 min',
    read: false,
  },
  {
    id: 'n3',
    type: 'info',
    message: 'Juan compartió su ubicación',
    time: 'Hace 1 hora',
    read: true,
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [appearance, setAppearance] = useState<AppearanceSettings>({
    textSize: 'normal',
    contrast: 'normal',
  });
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [medications, setMedications] = useState<Medication[]>(initialMedications);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);

  const addNotification = (message: string, type: AppNotification['type'] = 'info') => {
    setNotifications(prev => [
      {
        id: Date.now().toString(),
        type,
        message,
        time: 'Ahora',
        read: false,
      },
      ...prev,
    ]);
  };

  const value = useMemo(
    () => ({
      user,
      setUser,
      appearance,
      setAppearance,
      activities,
      setActivities,
      medications,
      setMedications,
      notifications,
      setNotifications,
      addNotification,
      markNotificationRead: (id: string) =>
        setNotifications(prev => prev.map(item => (item.id === id ? { ...item, read: true } : item))),
      markAllNotificationsRead: () => setNotifications(prev => prev.map(item => ({ ...item, read: true }))),
      deleteNotification: (id: string) => setNotifications(prev => prev.filter(item => item.id !== id)),
    }),
    [activities, appearance, medications, notifications, user],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function getTextScale(textSize: AppearanceSettings['textSize']) {
  if (textSize === 'xlarge') return 1.22;
  if (textSize === 'large') return 1.12;
  return 1;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within AppProvider');
  return context;
}
