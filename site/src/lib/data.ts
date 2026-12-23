import hospitalRaw from '../data/hospital.json';
import servicesRaw from '../data/services.json';
import clinicsRaw from '../data/clinics.json';
import doctorsPublishedRaw from '../data/doctors.json';
import packagesPublishedRaw from '../data/packages.json';
import doctorsFixtureRaw from '../../tests/fixtures/doctors.fixture.json';
import packagesFixtureRaw from '../../tests/fixtures/packages.fixture.json';
import facilitiesRaw from '../data/facilities.json';
import faqsRaw from '../data/faqs.json';
import insuranceRaw from '../data/insurance.json';
import { hasKey } from './i18n';
import {
  HospitalSchema,
  ServiceOrClinicSchema,
  DoctorSchema,
  PackageSchema,
  InfoRecordSchema,
  type HospitalData,
  type ServiceOrClinic,
  type DoctorRecord,
  type PackageRecord,
  type InfoRecord,
} from './schema';

const useSyntheticFixtures = import.meta.env.NAWINNA_FIXTURES === '1';

function verifyTranslationKeys(keys: string[], context: string): void {
  for (const key of keys) {
    if (!hasKey(key)) {
      throw new Error(`Data contract error in ${context}: unknown i18n key "${key}"`);
    }
  }
}

export const hospital: HospitalData = HospitalSchema.parse(hospitalRaw);

export const services: ServiceOrClinic[] = ServiceOrClinicSchema.array().parse(servicesRaw);
for (const item of services) {
  verifyTranslationKeys([item.titleKey, item.summaryKey, item.hoursKey], `services:${item.id}`);
}

export const clinics: ServiceOrClinic[] = ServiceOrClinicSchema.array().parse(clinicsRaw);
for (const item of clinics) {
  verifyTranslationKeys([item.titleKey, item.summaryKey, item.hoursKey], `clinics:${item.id}`);
}

const rawDoctorsSource = useSyntheticFixtures ? doctorsFixtureRaw : doctorsPublishedRaw;
export const doctors: DoctorRecord[] = DoctorSchema.array().parse(rawDoctorsSource);
const clinicIds = new Set(clinics.map((c) => c.id));
for (const doc of doctors) {
  if (!clinicIds.has(doc.specialtyId)) {
    throw new Error(`Doctor "${doc.id}" references unknown specialtyId "${doc.specialtyId}"`);
  }
}

const rawPackagesSource = useSyntheticFixtures ? packagesFixtureRaw : packagesPublishedRaw;
export const packages: PackageRecord[] = PackageSchema.array().parse(rawPackagesSource);
for (const pkg of packages) {
  verifyTranslationKeys([pkg.titleKey], `packages:${pkg.id}`);
}

export const facilities: InfoRecord[] = InfoRecordSchema.array().parse(facilitiesRaw);
for (const rec of facilities) {
  verifyTranslationKeys([rec.titleKey, rec.bodyKey], `facilities:${rec.id}`);
}

export const faqs: InfoRecord[] = InfoRecordSchema.array().parse(faqsRaw);
for (const rec of faqs) {
  verifyTranslationKeys([rec.titleKey, rec.bodyKey], `faqs:${rec.id}`);
}

export const insurance: InfoRecord[] = InfoRecordSchema.array().parse(insuranceRaw);
for (const rec of insurance) {
  verifyTranslationKeys([rec.titleKey, rec.bodyKey], `insurance:${rec.id}`);
}

export const isSyntheticFixtureBuild = useSyntheticFixtures;
