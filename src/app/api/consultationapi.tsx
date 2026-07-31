import type { ClinicSlots } from "@/src/generated/prisma/client";
import apiRequest from "@/src/lib/apirequest";


export interface Consultation {
  id: string;
  appointmentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateConsultationDto {
  appointmentId: string;
}

export interface UpdateConsultationDto {
  appointmentId?: string;
}

export const createConsultation = (
  data: CreateConsultationDto,
): Promise<{ data: Consultation }> => apiRequest("Consultation", "POST", data);

export const getConsultation = (id: string): Promise<{ data: Consultation }> =>
  apiRequest(`Consultation/${id}`, "GET");

export const updateConsultation = (
  id: string,
  data: UpdateConsultationDto,
): Promise<{ data: Consultation }> =>
  apiRequest(`Consultation/${id}`, "PUT", data);

export const deleteConsultation = (id: string) =>
  apiRequest(`Consultation`, "DELETE", {
    where: { id: id },
  });

//   sympotoms

export interface ConsultationSymptom {
  id: string;
  consultationId: string;
  symptomId: string;
}

export interface CreateConsultationSymptomDto {
  consultationId: string;
  symptomId: string;
}

export interface UpdateConsultationSymptomDto {
  symptomId?: string;
}

export const createConsultationSymptom = (data: CreateConsultationSymptomDto) =>
  apiRequest("ConsultationSymptom", "POST", data);

export const getConsultationSymptom = (id: string) =>
  apiRequest(`ConsultationSymptom?consultationId=${id}`, "GET");

export const updateConsultationSymptom = (
  id: string,
  data: UpdateConsultationSymptomDto,
) => apiRequest(`ConsultationSymptom?id=${id}`, "PUT", data);

export const deleteConsultationSymptom = (id: string) =>
  apiRequest(`ConsultationSymptom?consultationId${id}`, "DELETE");

//medicine
export interface ConsultationMedicine {
  id: string;
  consultationId: string;
  medicineId: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  instructions?: string;
}

export interface CreateConsultationMedicineDto {
  consultationId: string;
  medicineId: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  instructions?: string;
}

export type UpdateConsultationMedicineDto =
  Partial<CreateConsultationMedicineDto>;

export const createConsultationMedicine = (
  data: CreateConsultationMedicineDto,
) => apiRequest("ConsultationMedicine", "POST", data);

export const getConsultationMedicine = (id: string) =>
  apiRequest(`ConsultationMedicine?consultationId=${id}`, "GET");

export const updateConsultationMedicine = (
  id: string,
  data: UpdateConsultationMedicineDto,
) => apiRequest(`ConsultationMedicine/${id}`, "PUT", data);

export const deleteConsultationMedicine = (id: string) =>
  apiRequest(`ConsultationMedicine/${id}`, "DELETE");

// treatment
export interface ConsultationTreatment {
  id: string;
  consultationId: string;
  treatmentId: string;
}

export interface CreateConsultationTreatmentDto {
  consultationId: string;
  treatmentId: string;
  assignedDoctorId?: string;
  plannedDate?: Date;
}

export interface UpdateConsultationTreatmentDto {
  treatmentId?: string;
  assignedDoctorId?: string;
  plannedDate?: Date;
}

export const createConsultationTreatment = (
  data: CreateConsultationTreatmentDto,
) => apiRequest("ConsultationTreatment", "POST", data);

export const getConsultationTreatment = (id: string) =>
  apiRequest(`ConsultationTreatment?consultationId=${id}`, "GET");

export const updateConsultationTreatment = (
  id: string,
  data: UpdateConsultationTreatmentDto,
) => apiRequest(`ConsultationTreatment?id=${id}`, "PUT", data);

export const deleteConsultationTreatment = (id: string) =>
  apiRequest(`ConsultationTreatment?id=${id}`, "DELETE");
//test

export interface ConsultationTest {
  id: string;
  consultationId: string;
  testId: string;
}

export interface CreateConsultationTestDto {
  consultationId: string;
  testId: string;
}

export interface UpdateConsultationTestDto {
  testId?: string;
}

export const createConsultationTest = (data: CreateConsultationTestDto) =>
  apiRequest("ConsultationTest", "POST", data);

export const getConsultationTest = (id: string) =>
  apiRequest(`ConsultationTest?consultationId=${id}`, "GET");

export const updateConsultationTest = (
  id: string,
  data: UpdateConsultationTestDto,
) => apiRequest(`ConsultationTest?consultationId=${id}`, "PUT", data);

export const deleteConsultationTest = (id: string) =>
  apiRequest(`ConsultationTest?consultationId=${id}`, "DELETE");

//premedication

export interface Premedication {
  id: string;
  consultationId: string;
  premedicationNote?: string;
  investigationNote?: string;
}

export interface CreatePremedicationDto {
  consultationId: string;
  premedicationNote?: string;
  investigationNote?: string;
}

export type UpdatePremedicationDto = Partial<CreatePremedicationDto>;

export const createPremedication = (data: CreatePremedicationDto) =>
  apiRequest("Premedication", "POST", data);

export const getPremedication = (id: string) =>
  apiRequest(`Premedication?consultationId=${id}`, "GET");

export const updatePremedication = (id: string, data: UpdatePremedicationDto) =>
  apiRequest(`Premedication`, "PUT", {
    where: { consultationId: id },
    data,
  });

export const deletePremedication = (id: string) =>
  apiRequest(`Premedication?consultationId=${id}`, "DELETE");

//generalinfo
export interface GeneralInfo {
  id: string;
  age: number;
  temp: number;
  bp: string;
  pulse: number;
  weight: number;
  height: number;
  bmi: number;
  problem: string;
  appointmentId: string;
}

export interface CreateGeneralInfoDto {
  age: number;
  temp: number;
  bp: string;
  pulse: number;
  weight: number;
  height: number;
  bmi: number;
  problem: string;
  appointmentId: string;
}

export type UpdateGeneralInfoDto = Partial<CreateGeneralInfoDto>;

export const createGeneralInfo = (
  data: CreateGeneralInfoDto,
): Promise<{ data: GeneralInfo }> => apiRequest("GeneralInfo", "POST", data);

export const getGeneralInfo = (id: string): Promise<{ data: GeneralInfo[] }> =>
  apiRequest(`GeneralInfo?appointmentId=${id}`, "GET");

export const updateGeneralInfo = (
  id: string,
  data: UpdateGeneralInfoDto,
): Promise<{ data: GeneralInfo }> =>
  apiRequest(`GeneralInfo`, "PUT", {
    where: { id: id },
    data,
  });

export const deleteGeneralInfo = (id: string): Promise<{ data: GeneralInfo }> =>
  apiRequest(`GeneralInfo?id=${id}`, "DELETE");

//follow up
export interface FollowUp {
  id: string;
  followUpDate?: string;
  slotId?: string;
  appointmentId?: string;
  isCompleted: boolean;
  slots?: ClinicSlots;
}

export interface CreateFollowUpDto {
  followUpDate?: string;
  slotId?: string;
  appointmentId?: string;
  isCompleted?: boolean;
}

export type UpdateFollowUpDto = Partial<CreateFollowUpDto>;

export const createFollowUp = (
  data: CreateFollowUpDto,
): Promise<{ data: FollowUp }> => apiRequest("FollowUp", "POST", data);

export const getFollowUp = (id: string): Promise<{ data: FollowUp }> =>
  apiRequest(`FollowUp?appointmentId=${id}`, "GET");

export const updateFollowUp = (
  id: string,
  data: UpdateFollowUpDto,
): Promise<{ data: FollowUp }> => apiRequest(`FollowUp/${id}`, "PUT", data);

export const deleteFollowUp = (id: string): Promise<{ data: FollowUp }> =>
  apiRequest(`FollowUp/${id}`, "DELETE");

export const getConsultationByAppointment = (appointmentId: string) => {
  return apiRequest(`Consultation?appointmentId=${appointmentId}`, "GET");
};
