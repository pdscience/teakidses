import {
  getAllRoutineProgress as dbGetAll,
  setRoutineProgressItem,
  getRoutineProgress as dbGetOne,
  clearRoutineProgress as dbClear,
  clearAllRoutineProgress as dbClearAll,
  getSetting,
  setSetting,
} from '../services/database';

export function useStorage() {
  const saveRoutineProgress = async (period: string, index: number, completed: boolean): Promise<void> => {
    await setRoutineProgressItem(period, index, completed);
  };

  const loadRoutineProgress = async (period: string, index: number): Promise<boolean> => {
    return await dbGetOne(period, index);
  };

  const loadAllRoutineProgress = async (period: string): Promise<boolean[]> => {
    return await dbGetAll(period);
  };

  const clearRoutineProgress = async (period: string): Promise<void> => {
    await dbClear(period);
  };

  const clearAllRoutineProgress = async (): Promise<void> => {
    await dbClearAll();
  };

  const saveSetting = async <T>(key: string, value: T): Promise<void> => {
    await setSetting(key, JSON.stringify(value));
  };

  const loadSetting = async <T>(key: string, defaultValue: T): Promise<T> => {
    const result = await getSetting(key);
    if (!result) return defaultValue;
    try { return JSON.parse(result) as T; } catch { return defaultValue; }
  };

  return {
    saveRoutineProgress,
    loadRoutineProgress,
    loadAllRoutineProgress,
    clearRoutineProgress,
    clearAllRoutineProgress,
    saveSetting,
    loadSetting,
  };
}
