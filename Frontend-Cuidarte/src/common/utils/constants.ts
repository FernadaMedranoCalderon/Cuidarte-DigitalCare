import type { ActivityType } from '@/types';
import { colors } from '../styles/theme';

export const activityLabels: Record<ActivityType, string> = {
  medication: 'Medicamento',
  appointment: 'Cita',
  exercise: 'Actividad',
  other: 'Otra',
};

export const activityColors: Record<ActivityType, string> = {
  medication: colors.primary,
  appointment: colors.primaryLight,
  exercise: colors.sky,
  other: colors.primary,
};

export const weekDayLabels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
