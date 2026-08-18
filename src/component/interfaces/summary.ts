import { GeneralInfo } from "@/src/generated/prisma/client";
import { Clinic, ClinicSlots, doctors, Patient } from "@prisma/client";

export interface Appointment {
  id: string;
  doctorId: string;
  clinicId: string;
  slotId: string;
  patientId: string;
  status: string;
  appointmentDate: string;
  createdAt: string;
  updatedAt: string;
  doctor: IBdoctor;
  patient: Patient;
  clinic: SummaryClinic;
  slot: ClinicSlots;
  generalInfo?: GeneralInfo | null;
  consultations?: Consultation | null;
  followup: FollowUp[];
}
export interface IBdoctor {
  name: string | null;
  id: string;
  mobile: string;
  mpin: string;
  createdAt: Date;
  updatedAt: Date;
  address: string | null;
  bio: string | null;
  gender: string | null;
  namespace: string | null;
  personalEmail: string | null;
  photo: string | null;
  parentDoctorId: string | null;
  doctorEducations?: {
    id: string;
    specialization: specialization[];
    degree: degree;
  }[];
}
export interface specialization {
  id: string;
  specialization: string;
}
export interface degree {
  id: string;
  name: string;
}
export interface SummaryClinic {
  id: string;
  createdAt: Date;
  updatedAt: Date | null;
  address: string | null;
  clinicName: string;
  clinicNumber: string | null;
  accountNumber: string | null;
  IFSCcode: string | null;
  doctorId: string | null;
  document?: {
    id: string;
    docType: string;
    entityType: string;
    fileId: string;
    fileName: string;
    fileUrl: string;
  }[];
}
export interface Consultation {
  id: string;
  appointmentId: string;
  createdAt: string;
  updatedAt: string;

  symptoms: ConsultationSymptom[];
  medicines: ConsultationMedicine[];
  treatments: ConsultationTreatment[];
  tests: ConsultationTest[];
  preMedication?: Premedication | null;
  document: DocumentFile[];
}

export interface ConsultationSymptom {
  id: string;
  consultationId: string;
  symptomId: string;
  symptom: Symptom;
}

export interface ConsultationMedicine {
  id: string;
  consultationId: string;
  medicineId: string;

  dosage?: string;
  frequency?: string;
  duration?: string;
  instructions?: string;

  medicine: DoctorMedicine;
}

export interface ConsultationTreatment {
  id: string;
  consultationId: string;
  treatmentId: string;

  assignedDoctorId?: string | null;
  plannedDate?: string | null;

  treatment: Treatment;
  assignedDoctor?: doctors | null;
}

export interface ConsultationTest {
  id: string;
  consultationId: string;
  testId: string;
  test: LabTest;
}

export interface Premedication {
  id: string;
  consultationId: string;
  premedicationNote?: string;
  investigationNote?: string;
}

export interface FollowUp {
  id: string;
  followUpDate?: string;
  slotId?: string;
  appointmentId?: string;
  isCompleted: boolean;

  slots?: ClinicSlots | null;
}

export interface DocumentFile {
  id: string;
  fileId: string;
  fileName: string;
  fileUrl: string;
  docType: string;
  entityType: string;
}

export interface DoctorMedicine {
  id: string;
  name: string;
  mg: number;
  doctorId: string;
}

export interface Symptom {
  id: string;
  name: string;
}

export interface Treatment {
  id: string;
  name: string;
  fees: number;
}

export interface LabTest {
  id: string;
  test_name: string;
  category: string;
  test_price: number;
  specimen_type: string;
  test_method: string;
  about_test: string;
}
