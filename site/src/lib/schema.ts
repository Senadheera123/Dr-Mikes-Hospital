import { z } from 'zod';

export const RecordStatusSchema = z.enum([
  'verified',
  'draft',
  'disputed',
  'missing',
  'expired',
]);

export type RecordStatus = z.infer<typeof RecordStatusSchema>;

export const VerifiedFieldSchema = z.object({
  value: z.string().min(1),
  status: RecordStatusSchema,
  evidenceRef: z.string().min(1),
  verifiedAt: z.string().nullable(),
  reviewBy: z.string().min(1),
});

export type VerifiedField = z.infer<typeof VerifiedFieldSchema>;

export const HospitalSchema = z.object({
  name: VerifiedFieldSchema,
  address: VerifiedFieldSchema,
  mainPhone: VerifiedFieldSchema,
  emergencyPhone: VerifiedFieldSchema,
  pin: VerifiedFieldSchema,
  email: VerifiedFieldSchema,
  gateway: VerifiedFieldSchema,
});

export type HospitalData = z.infer<typeof HospitalSchema>;

export const ServiceOrClinicSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titleKey: z.string().min(1),
  summaryKey: z.string().min(1),
  hoursKey: z.string().min(1),
  relatedIds: z.array(z.string()),
  status: RecordStatusSchema,
  evidenceRef: z.string().min(1),
  reviewBy: z.string().min(1),
});

export type ServiceOrClinic = z.infer<typeof ServiceOrClinicSchema>;

export const WeekdaySchema = z.enum([
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]);

export type Weekday = z.infer<typeof WeekdaySchema>;

export const DoctorSessionSchema = z.object({
  weekday: WeekdaySchema,
  startLocal: z.string().regex(/^\d{2}:\d{2}$/),
  endLocal: z.string().regex(/^\d{2}:\d{2}$/),
  effectiveFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  effectiveTo: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  exceptions: z.array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
});

export const DoctorSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  approvedDisplayName: z.string().min(1),
  specialtyId: z.string().min(1),
  aliases: z.array(z.string()),
  sessions: z.array(DoctorSessionSchema),
  status: RecordStatusSchema,
  evidenceRef: z.string().min(1),
  reviewBy: z.string().min(1),
});

export type DoctorRecord = z.infer<typeof DoctorSchema>;

export const PackageSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titleKey: z.string().min(1),
  inclusions: z.array(z.string().min(1)),
  exclusions: z.array(z.string().min(1)),
  amountLKR: z.number().positive('Unknown package prices must be null, never 0').nullable(),
  validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  status: RecordStatusSchema,
  evidenceRef: z.string().min(1),
  reviewBy: z.string().min(1),
});

export type PackageRecord = z.infer<typeof PackageSchema>;

export const InfoRecordSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  category: z.string().min(1),
  titleKey: z.string().min(1),
  bodyKey: z.string().min(1),
  status: RecordStatusSchema,
  evidenceRef: z.string().min(1),
  reviewBy: z.string().min(1),
});

export type InfoRecord = z.infer<typeof InfoRecordSchema>;

export const DictionarySchema = z.record(
  z.string().min(1),
  z
    .string()
    .min(1)
    .refine((val) => !/<[a-z!/][\s\S]*>/i.test(val), {
      message: 'Translation strings must remain plain text (no raw HTML tags)',
    })
);

export type Dictionary = z.infer<typeof DictionarySchema>;

export function assertExactKeyParity(
  en: Dictionary,
  si: Dictionary,
  ta: Dictionary
): void {
  const baseKeys = Object.keys(en).sort();
  for (const [locale, dict] of [
    ['si', si],
    ['ta', ta],
  ] as const) {
    const keys = Object.keys(dict).sort();
    const missing = baseKeys.filter((k) => !(k in dict));
    const extra = keys.filter((k) => !(k in en));
    if (missing.length > 0 || extra.length > 0) {
      throw new Error(
        `i18n key parity mismatch for locale "${locale}": missing=[${missing.join(', ')}], extra=[${extra.join(', ')}]`
      );
    }
  }
}
