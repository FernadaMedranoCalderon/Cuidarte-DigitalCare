import { isSameDay, isToday } from 'date-fns';
import type { Activity, EvidenceType } from '@/types';
import { useAppStore } from '@/store/AppStore';

export function useSeniorActivities() {
  const { activities, setActivities, addNotification } = useAppStore();

  const completeActivity = (activityId: string, evidenceType: EvidenceType = 'button') => {
    setActivities(prev =>
      prev.map(activity =>
        activity.id === activityId
          ? {
              ...activity,
              completed: true,
              justification: undefined,
              evidencePhoto:
                evidenceType === 'photo' ? 'photo-simulated' : evidenceType === 'location' ? 'location-shared' : activity.evidencePhoto,
            }
          : activity,
      ),
    );
    const activity = activities.find(item => item.id === activityId);
    addNotification(`Actividad completada: ${activity?.title ?? 'actividad'}`, 'success');
  };

  const justifyActivity = (activityId: string, reason: string) => {
    setActivities(prev => prev.map(activity => (activity.id === activityId ? { ...activity, justification: reason } : activity)));
    addNotification(`No se pudo realizar: ${reason}`, 'alert');
  };

  return {
    activities,
    todayActivities: activities.filter(activity => isToday(activity.date)),
    activitiesForDate: (date: Date): Activity[] => activities.filter(activity => isSameDay(activity.date, date)),
    setActivities,
    completeActivity,
    justifyActivity,
  };
}
