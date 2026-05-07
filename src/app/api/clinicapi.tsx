import apiRequest from "@/src/lib/apirequest";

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
  clinicName: string;
  address?: string;
  clinicNumber?: string;
  accountNumber?: string;
  IFSCcode?: string;
  services: string[];
  schedules: Schedule[];
};

export const insertClinic = async (data: ClinicPayload) => {
  return await apiRequest("Clinic", "POST", data);
};

export const getAllClinics = () => apiRequest("Clinic", "GET");
