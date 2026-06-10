export interface Docs {
  id: string;
  hospitalId: string;
  docType: string;
  fileUrl: string;
  fileId: string;
  fileName: string;
}

export interface Work {
  id?: string;
  workType: string;
  workPrice: string;
}
export interface Laboratory {
  id?: string;
  labName: string;
  labContact: string;
}
export interface LaboratoryWork {
  workName: string;
  workId: string;
  labId: string;
  price: string;
  contact: string;
  patientId: string; // later replace with patient Id by creating relation
  clinicId: string;
  givenDate: Date;
  receivedDate: Date;
  comment?: string;
}
export const DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
] as const;

export type DayOfWeek = (typeof DAYS)[number];

export type Shift = {
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
};

export type Schedule = {
  dayOfWeek: DayOfWeek;
  shifts: Shift[];
};

export type ClinicPayload = {
  id?: string;
  clinicName: string;
  address?: string;
  clinicNumber?: string;
  accountNumber?: string;
  IFSCcode?: string;
  services: string[];
  schedules: Schedule[];
  documents?: {
    entityType: "CLINIC";
    docType: string;
    fileId: string;
    fileUrl: string;
    fileName?: string;
  }[];
};
export const genderOptions = [
  { id: 0, name: "Male" },
  { id: 1, name: "Female" },
  { id: 2, name: "Other" },
];
export interface PatientPayload {
  id?: string;
  fullName?: string;
  mobile: string;
  mpin?: string;
  birthdate?: Date | null;
  age?: number | null;
  gender?: string;
  bloodGroup?: string;
  email?: string;
  emergencyContact?: string;
  weight?: number | null;
  height?: number | null;
  address?: string;
}

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export interface ClinicGeneralInfo {
  id: string;
  clinicName: string | null;
  address: string | null;
  clinicNumber: string | null;
  accountNumber: string | null;
  IFSCcode: string | null;
  document?: {
    entityType: "CLINIC";
    docType: string;
    fileId: string;
    fileUrl: string;
    fileName?: string;
  }[];
}

export interface ClinicServicesIB {
  id: string;
  clinicId: string;
  serviceId: string;
  service: {
    id: string;
    name: string;
  };
}

export interface ShiftPayload {
  id?: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

export interface ShiftIB {
  id: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

export interface ClinicSchedulePayload {
  id?: string;
  clinicId: string;
  dayOfWeek: DayOfWeek;
  shifts: ShiftPayload[];
}

export interface ShiftFormData {
  id?: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

export interface ClinicScheduleFormData {
  id?: string;
  clinicId: string;
  dayOfWeek: string;
  shifts: ShiftFormData[];
}
export interface ClinicShiftPayload {
  id?: string;
  scheduleId: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  slots?: ClinicSlot[];
}

export interface ClinicSlot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  createdAt: string;
  shiftId: string;
}

export interface Patient {
  id: string;
  fullName?: string | null;
  mobile: string;
  mpin: string;
  address?: string | null;
  birthdate?: string | null;
  age?: number | null;
  bloodGroup?: string | null;
  gender?: string | null;
  weight?: number | null;
  height?: number | null;
  email?: string | null;
  emergencyContact?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Clinic {
  id: string;
  clinicName: string;
  address: string;
  clinicNumber: string;

  services: ClinicService[];
  schedules: ClinicSchedule[];
  document: ClinicDocument[];
}

export interface ClinicService {
  id: string;
  service: {
    id: string;
    name: string;
  };
}

export interface ClinicSchedule {
  id: string;
  dayOfWeek: string;
  shifts: ClinicShift[];
}

export interface ClinicShift {
  id: string;
}

export interface ClinicDocument {
  id: string;
  fileUrl: string;
}

export interface EducationForm {
  doctorId: string;
  degreeId: string;
  specializationId: string;
  college: string;
  completionYear: string;
}
export interface ExperienceForm {
  doctorId: string;
  startYear: string;
  endYear: string;
  clinic: string;
  description?: string;
}
export interface Treatment {
  name: string;
  fees: number;
  doctorId: string;
}
export interface AddMedicine {
  name: string;
  mg: number;
  doctorId: string;
}
