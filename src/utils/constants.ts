import type { ActivityLevel } from '../types';

// Коэффициенты активности для расчета поддержания веса
export const ACTIVITY_COEFFICIENTS: Record<ActivityLevel, number> = {
  minimal: 1.2,
  low: 1.375,
  medium: 1.55,
  high: 1.7,
  veryHigh: 1.9
};

// Соответствие между id в HTML и типами
export const ACTIVITY_IDS: Record<string, ActivityLevel> = {
  'min': 'minimal',
  'low': 'low',
  'mid': 'medium',
  'high': 'high',
  'very-high': 'veryHigh'
};

// Человеко-читаемые названия активностей
export const ACTIVITY_NAMES: Record<ActivityLevel, string> = {
  minimal: 'Минимальная',
  low: 'Низкая',
  medium: 'Средняя',
  high: 'Высокая',
  veryHigh: 'Очень высокая'
};