import { getColomboTodayISO, isOnOrAfterColomboToday } from './colomboTime';

export interface ApprovedTarget {
  value: string; // "doctor:<id>" or "package:<id>"
  kind: 'doctor' | 'package';
  id: string;
  label: string;
}

export interface MockRequestInput {
  targetValue: string;
  name: string;
  phone: string;
  preferredDate: string;
}

export type MockFieldErrorKey =
  | 'form.errorTarget'
  | 'form.errorName'
  | 'form.errorPhone'
  | 'form.errorDate';

export interface MockRequestFailure {
  ok: false;
  errors: Partial<Record<'target' | 'name' | 'phone' | 'preferredDate', MockFieldErrorKey>>;
}

export interface MockSimulatedReceipt {
  targetLabel: string;
  preferredDate: string;
  maskedPhone: string;
  disclaimerKey: 'form.demoSuccess';
}

export interface MockRequestSuccess {
  ok: true;
  receipt: MockSimulatedReceipt;
}

export type MockRequestOutcome = MockRequestFailure | MockRequestSuccess;

const SL_PHONE_REGEX = /^(?:0\d{9}|\+94\d{9})$/;

export function normalizeSriLankaPhone(raw: string): string {
  return raw.trim().replace(/[\s-]+/g, '');
}

function maskPhone(normalized: string): string {
  const tail = normalized.slice(-3);
  return normalized.startsWith('+94') ? `+94 ••• ••• ${tail}` : `0•• ••• •${tail}`;
}

/**
 * Pure in-memory request validator and simulator.
 * Zero network calls, zero persistent browser storage, zero console logging of personal fields.
 */
export function submitMockRequest(
  raw: MockRequestInput,
  approvedTargets: ReadonlyMap<string, ApprovedTarget>,
  colomboTodayISO: string = getColomboTodayISO()
): MockRequestOutcome {
  const errors: MockRequestFailure['errors'] = {};

  const targetValue = raw.targetValue.trim();
  const matchedTarget = approvedTargets.get(targetValue);
  if (!matchedTarget) {
    errors.target = 'form.errorTarget';
  }

  const trimmedName = raw.name.trim().replace(/\s+/g, ' ');
  if (trimmedName.length < 2 || trimmedName.length > 120) {
    errors.name = 'form.errorName';
  }

  const normalizedPhone = normalizeSriLankaPhone(raw.phone);
  if (!SL_PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = 'form.errorPhone';
  }

  const trimmedDate = raw.preferredDate.trim();
  if (!isOnOrAfterColomboToday(trimmedDate, colomboTodayISO)) {
    errors.preferredDate = 'form.errorDate';
  }

  if (Object.keys(errors).length > 0 || !matchedTarget) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    receipt: {
      targetLabel: matchedTarget.label,
      preferredDate: trimmedDate,
      maskedPhone: maskPhone(normalizedPhone),
      disclaimerKey: 'form.demoSuccess',
    },
  };
}
