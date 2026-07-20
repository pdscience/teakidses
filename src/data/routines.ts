import type { RoutineItem, RoutineProgress } from '../types/models';

export const routineData: Record<'morning' | 'afternoon' | 'night', RoutineItem[]> = {
  morning: [
    { icon: '⏰', text: 'Despertar', period: 'morning', index: 0 },
    { icon: '🛏️', text: 'Hacer la cama', period: 'morning', index: 1 },
    { icon: '🪥', text: 'Cepillar los dientes', period: 'morning', index: 2 },
    { icon: '💧', text: 'Lavarse la cara', period: 'morning', index: 3 },
    { icon: '☕', text: 'Desayunar', period: 'morning', index: 4 },
    { icon: '👕', text: 'Vestirse', period: 'morning', index: 5 },
    { icon: '🎒', text: 'Preparar mochila', period: 'morning', index: 6 },
    { icon: '🏫', text: 'Escuela', period: 'morning', index: 7 },
  ],
  afternoon: [
    { icon: '🍲', text: 'Almuerzo', period: 'afternoon', index: 0 },
    { icon: '😴', text: 'Descanso', period: 'afternoon', index: 1 },
    { icon: '⚽', text: 'Jugar', period: 'afternoon', index: 2 },
    { icon: '🍎', text: 'Merienda', period: 'afternoon', index: 3 },
    { icon: '📝', text: 'Deberes', period: 'afternoon', index: 4 },
    { icon: '📚', text: 'Estudiar', period: 'afternoon', index: 5 },
    { icon: '🎨', text: 'Actividades extra', period: 'afternoon', index: 6 },
    { icon: '🏞️', text: 'Pasear', period: 'afternoon', index: 7 },
  ],
  night: [
    { icon: '🍽️', text: 'Cena', period: 'night', index: 0 },
    { icon: '🧸', text: 'Guardar juguetes', period: 'night', index: 1 },
    { icon: '🚿', text: 'Bañarse', period: 'night', index: 2 },
    { icon: '👚', text: 'Pijama', period: 'night', index: 3 },
    { icon: '🪥', text: 'Cepillar los dientes', period: 'night', index: 4 },
    { icon: '📖', text: 'Leer cuento', period: 'night', index: 5 },
    { icon: '🌙', text: 'Dormir', period: 'night', index: 6 },
  ],
};

export function getRoutineItems(period: 'morning' | 'afternoon' | 'night'): RoutineItem[] {
  return routineData[period];
}

export function getAllRoutineItems(): RoutineItem[] {
  return [...routineData.morning, ...routineData.afternoon, ...routineData.night];
}

export function createEmptyRoutineProgress(period: string): RoutineProgress {
  const items = getRoutineItems(period as 'morning' | 'afternoon' | 'night');
  const completedItems = Array(items.length).fill(false);
  return createRoutineProgressFromStorage(period, completedItems);
}

export function createRoutineProgressFromStorage(period: string, completedItems: boolean[]): RoutineProgress {
  const completedCount = completedItems.filter(item => item).length;
  const totalCount = completedItems.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return {
    period,
    completedCount,
    totalCount,
    completedItems,
    progress,
    progressText: `${Math.round(progress)}%`,
    isCompleted: completedCount === totalCount,
  };
}

export function getPeriodName(period: string): string {
  switch (period) {
    case 'morning': return 'Mañana';
    case 'afternoon': return 'Tarde';
    case 'night': return 'Noche';
    default: return period;
  }
}

export { createRoutineProgressFromStorage as getRoutineProgressData };
