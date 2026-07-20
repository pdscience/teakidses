import { Capacitor } from '@capacitor/core';

let db: any = null;

async function initSQLite(): Promise<void> {
  const { CapacitorSQLite, SQLiteConnection } = await import('@capacitor-community/sqlite');
  const sqlite = new SQLiteConnection(CapacitorSQLite);
  db = await sqlite.createConnection('teakids', false, 'no-encryption', 1, false);
  await db.open();
  await db.execute(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);
  await db.execute(`
    CREATE TABLE IF NOT EXISTS routine_progress (
      period TEXT NOT NULL,
      item_index INTEGER NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (period, item_index)
    )
  `);
}

export async function initDatabase(): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await initSQLite();
      return;
    } catch (e) {
      console.warn('[DB] SQLite init failed, using localStorage:', e);
    }
  }
}

export async function getSetting(key: string): Promise<string | null> {
  if (db) {
    try {
      const res = await db.query('SELECT value FROM settings WHERE key = ?', [key]);
      return res.values?.length ? res.values[0].value : null;
    } catch { }
  }
  return localStorage.getItem(key);
}

export async function setSetting(key: string, value: string): Promise<void> {
  if (db) {
    try {
      await db.run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
      return;
    } catch { }
  }
  localStorage.setItem(key, value);
}

export async function removeSetting(key: string): Promise<void> {
  if (db) {
    try {
      await db.run('DELETE FROM settings WHERE key = ?', [key]);
      return;
    } catch { }
  }
  localStorage.removeItem(key);
}

const PERIOD_LENGTHS: Record<string, number> = {
  morning: 8, afternoon: 8, night: 7,
};

export async function getRoutineProgress(period: string, index: number): Promise<boolean> {
  if (db) {
    try {
      const res = await db.query(
        'SELECT completed FROM routine_progress WHERE period = ? AND item_index = ?',
        [period, index]
      );
      return res.values?.length ? res.values[0].completed === 1 : false;
    } catch { }
  }
  const key = `routine_${period}_${index}`;
  const val = localStorage.getItem(key);
  if (!val) return false;
  try { return JSON.parse(val); } catch { return false; }
}

export async function setRoutineProgressItem(period: string, index: number, completed: boolean): Promise<void> {
  if (db) {
    try {
      await db.run(
        'INSERT OR REPLACE INTO routine_progress (period, item_index, completed) VALUES (?, ?, ?)',
        [period, index, completed ? 1 : 0]
      );
      return;
    } catch { }
  }
  localStorage.setItem(`routine_${period}_${index}`, JSON.stringify(completed));
}

export async function getAllRoutineProgress(period: string): Promise<boolean[]> {
  const count = PERIOD_LENGTHS[period] || 0;
  if (db) {
    try {
      const res = await db.query(
        'SELECT item_index, completed FROM routine_progress WHERE period = ? ORDER BY item_index',
        [period]
      );
      const progress: boolean[] = new Array(count).fill(false);
      if (res.values) {
        for (const row of res.values) {
          progress[row.item_index] = row.completed === 1;
        }
      }
      return progress;
    } catch { }
  }
  const result: boolean[] = [];
  for (let i = 0; i < count; i++) {
    const val = localStorage.getItem(`routine_${period}_${i}`);
    result.push(val ? JSON.parse(val) : false);
  }
  return result;
}

export async function clearRoutineProgress(period: string): Promise<void> {
  if (db) {
    try {
      await db.run('DELETE FROM routine_progress WHERE period = ?', [period]);
      return;
    } catch { }
  }
  const count = PERIOD_LENGTHS[period] || 0;
  for (let i = 0; i < count; i++) {
    localStorage.removeItem(`routine_${period}_${i}`);
  }
}

export async function clearAllRoutineProgress(): Promise<void> {
  if (db) {
    try {
      await db.run('DELETE FROM routine_progress');
      return;
    } catch { }
  }
  for (const period of Object.keys(PERIOD_LENGTHS)) {
    const count = PERIOD_LENGTHS[period];
    for (let i = 0; i < count; i++) {
      localStorage.removeItem(`routine_${period}_${i}`);
    }
  }
}
