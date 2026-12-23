import type { DoctorRecord, DoctorSessionSchema, Weekday } from './schema';
import type { z } from 'zod';

export type DoctorSession = z.infer<typeof DoctorSessionSchema>;

const WEEKDAY_INDEX: Record<Weekday, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

/**
 * Returns YYYY-MM-DD in Asia/Colombo (UTC+05:30).
 */
export function getColomboTodayISO(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const y = parts.find((p) => p.type === 'year')?.value ?? '';
  const m = parts.find((p) => p.type === 'month')?.value ?? '';
  const d = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${y}-${m}-${d}`;
}

/**
 * Validates that a string is a real Gregorian calendar YYYY-MM-DD date (rejects e.g. 2026-02-30).
 */
export function isValidRealISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [yStr, mStr, dStr] = value.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function isOnOrAfterColomboToday(
  dateISO: string,
  colomboTodayISO: string = getColomboTodayISO()
): boolean {
  if (!isValidRealISODate(dateISO)) return false;
  return dateISO >= colomboTodayISO;
}

function addDaysISO(baseISO: string, offsetDays: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yy = String(dt.getUTCFullYear()).padStart(4, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function weekdayOfISO(dateISO: string): number {
  const [y, m, d] = dateISO.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export interface EvaluatedDoctor {
  doctor: DoctorRecord;
  validSessions: DoctorSession[];
  upcomingExceptions: string[];
  nextValidDateISO: string | null;
}

/**
 * Filters out expired sessions (effectiveTo < colomboTodayISO) and computes the next valid session date in Asia/Colombo.
 */
export function evaluateAndSortDoctors(
  records: DoctorRecord[],
  colomboTodayISO: string = getColomboTodayISO()
): EvaluatedDoctor[] {
  const evaluated: EvaluatedDoctor[] = [];

  for (const doctor of records) {
    if (doctor.status === 'missing' || doctor.status === 'expired' || doctor.status === 'disputed') {
      continue;
    }

    const validSessions = doctor.sessions.filter(
      (s) => s.effectiveTo >= colomboTodayISO && s.effectiveFrom <= s.effectiveTo
    );
    if (validSessions.length === 0) {
      continue;
    }

    const upcomingExceptions = Array.from(
      new Set(
        validSessions.flatMap((s) =>
          s.exceptions.filter((ex) => ex >= colomboTodayISO)
        )
      )
    ).sort();

    let nextValidKey: string | null = null;
    let nextValidDateISO: string | null = null;

    for (let offset = 0; offset < 28; offset++) {
      const candidateISO = addDaysISO(colomboTodayISO, offset);
      const candidateDay = weekdayOfISO(candidateISO);

      for (const session of validSessions) {
        if (WEEKDAY_INDEX[session.weekday] !== candidateDay) continue;
        if (candidateISO < session.effectiveFrom || candidateISO > session.effectiveTo) continue;
        if (session.exceptions.includes(candidateISO)) continue;

        const sortKey = `${candidateISO}T${session.startLocal}`;
        if (nextValidKey === null || sortKey < nextValidKey) {
          nextValidKey = sortKey;
          nextValidDateISO = candidateISO;
        }
      }
      if (nextValidKey !== null) break;
    }

    evaluated.push({
      doctor,
      validSessions,
      upcomingExceptions,
      nextValidDateISO,
    });
  }

  return evaluated.sort((a, b) => {
    if (a.nextValidDateISO && b.nextValidDateISO) {
      return a.nextValidDateISO.localeCompare(b.nextValidDateISO);
    }
    if (a.nextValidDateISO) return -1;
    if (b.nextValidDateISO) return 1;
    return a.doctor.approvedDisplayName.localeCompare(b.doctor.approvedDisplayName);
  });
}
