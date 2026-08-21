import type {
  AppointmentStatus,
  DoctorDegree,
  doctors,
  LabTest,
  Medicine,
  PaymentStatus,
  specialization,
  Symptom,
} from "@/src/generated/prisma/client";

export interface Docs {
  id: string;
  hospitalId: string;
  docType: string;
  fileUrl: string;
  fileId: string;
  fileName: string;
}
export interface consultationSymptom {
  consultaionId: string;
  id: string;
  symptomId: string;
  symptom: SymptomIB;
}
export interface Work {
  id?: string;
  workType: string;
  workPrice: string;
  doctorId: string;
}
export interface Laboratory {
  id?: string;
  labName: string;
  labContact: string;
  doctorId: string;
}
export interface LaboratoryFilter {
  id: string;
  labName: string;
  labContact: string;
  doctorId: string;
}
export interface LaboratoryWork {
  id?: string;
  workName: string;
  workId: string;
  labId: string;
  price: string;
  contact: string;
  patientId: string; // later replace with patient Id by creating relation
  clinicId: string;
  doctorId: string;
  givenDate: Date;
  receivedDate: Date;
  comment?: string;
  lab?: Laboratory;
  clinic?: ClinicGeneralInfo;
  patient?: Patient;
  toothNumber: string[];
}

export interface LaboratoryWorkList {
  id: string;
  workName: string;
  toothNumber: string[];
  lab?: Laboratory;
  price: string;
  contact: string;
  givenDate: string;
  receivedDate: string;
  comment?: string;
  clinic: ClinicGeneralInfo;
  patient: Patient;
}

export interface LaboratoryFilters {
  doctorId: string;

  page: number;

  limit: number;

  selectedLab?: string;

  search?: string;

  startDate?: string;

  endDate?: string;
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
  id?: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
};

export type Schedule = {
  id?: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  consultationFee: number;
  isActive?: boolean;
  slots?: ClinicSlot[];
};

export type ClinicPayload = {
  id?: string;
  clinicName: string;
  address?: string;
  clinicNumber?: string;
  accountNumber?: string;
  IFSCcode?: string;
  services: string[];
  clinicEmail?: string;
  doctorId: string;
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
  slots: ClinicSlot[];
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
  shifts?: ClinicShift[];
  slots?: ClinicSlot[];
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
  id?: string;
  name: string;
  mg: number;
  doctorId: string;
}
export interface FollowUpIB {
  id: string;
  appointmentId: string | null;
  followUpDate: Date | string | null;
  slotId: string | null;
  isCompleted: boolean;
  slots?: {
    id: string;
    startTime: string;
    endTime: string;
    isBooked: boolean;
  };
}

export interface AppointmentIB {
  id: string;
  appointmentDate: string;
  name: string;
  mobile: string;
  clinicName: string;
  doctorName: string;
  startTime: string;
  status?: string;
  clinicId?: string;
  patientId?: string;
  followupstartTime?: string;
  followupdate?: string;
  followup?: FollowUpIB[];
}
export interface followup {
  id: string;
  followUpDate: Date | null;
  slotId: string | null;
  isCompleted: boolean;
  appointmentId: string | null;
  slots: ClinicSlot;
}

export interface Appointment {
  id: string;
  appointmentDate: string;
  name: string;
  patient: Patient;
  doctor: doctors;
  clinic: ClinicGeneralInfo;
  slot: ClinicSlot;
  followup?: followup[];
  consultations: AppointmentConsultation;
  followupstartTime?: string;
  followupdate?: string;
}
export interface AppointmentConsultation {
  symptoms: Symptom;
  medicines: Medicine;
  treatments: Treatment;
  tests: LabTest;
}
export const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
export const formatTime = (date: string) => {
  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export interface MedicineIB {
  id: string;
  name: string;
  mg: number;
}

export interface TreatmentIB {
  id: string;
  name: string;
  fees: number;
}
export interface EducationIB {
  id: string;
  degree: string;
  specialization: string;
  college: string;
  completionYear: string;
}

export interface ExperienceIB {
  id: string;
  startYear: string;
  endYear: string;
  clinic: string;
  description: string;
}

export interface Education {
  id: string;
  degree: DoctorDegree;
  specialization: specialization;
  college: string;
  completionYear: string;
}
export interface CreateClinicPayload {
  clinicName: string;
  address?: string;
  clinicNumber?: string;
  accountNumber?: string;
  IFSCcode?: string;
  doctorId?: string;

  services?: {
    serviceId: string;
  }[];

  schedules?: {
    dayOfWeek:
      | "MONDAY"
      | "TUESDAY"
      | "WEDNESDAY"
      | "THURSDAY"
      | "FRIDAY"
      | "SATURDAY"
      | "SUNDAY";

    shifts: {
      shiftName?: string;
      startTime: string;
      endTime: string;
      slotDuration: number;
      isActive?: boolean;
    }[];
  }[];
}
export interface Doctor {
  id: string;
  name: string;
  gender: string;
  personalEmail: string;
  address: string;
  bio?: string;
  role: string;
  namespace?: string;
  photo?: string;
}

export interface LabTestItem {
  id: string;
  test_name: string;
  test_price: string;
  about_test: string;
  category: string;
  specimen_type: string;
  test_method: string;
  actual_amount: string;
  increased_by_10: string;
  lab_id: number;
  lab_test_id: number;
  test_code: string;
  test_img: string | null;
  age: string | null;
  created: string | null;
  modified: string | null;
  status: number;
}
export interface SymptomIB {
  id?: string;
  name: string;
}

export interface ConsultationTreatmentIB {
  id?: string;
  consultationId: string;
  treatmentId: string;
  assignedDoctorId: string;
  plannedDate: string;
  treatment?: Treatment;
  assignedDoctor?: doctors;
}
export interface MedicineItem {
  medicineId: string;
  medicineName: string;
  take: string;
  duration: string;
  mg: string;
  note: string;
  frequency: {
    morning: boolean;
    afternoon: boolean;
    evening: boolean;
    night: boolean;
  };
}

export interface ConsultationMedicineIB {
  id?: string;
  consultationId: string;
  medicineId: string;
  frequency: string;
  dosage: string;
  duration: string;
  instructions: string;
  medicine?: MedicineIB;
}

export interface CashPayload {
  paidAmount: number;
  extraFee: number;
  totalAmount: number;
  paymentMethod: "CASH";
  paymentStatus: PaymentStatus;
  status: AppointmentStatus;
  doctorId: string;
  clinicId: string;
  consultationId: string;
  patientId: string;
  appointmentId: string;
}
