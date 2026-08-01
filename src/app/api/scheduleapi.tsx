import apiRequest from "@/src/lib/apirequest";

export interface ClinicSlot {
  id?: string;
  startTime: string;
  endTime: string;
  isBooked?: boolean;
}
export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";
export interface ClinicSchedule {
  id?: string;
  clinicId: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  consultationFee: number;
  isActive?: boolean;
}
export const WEEK_DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
] as const;

export const getClinicSchedules = async (clinicId: string) => {
  return apiRequest(`ClinicSchedule?clinicId=${clinicId}`, "GET");
};
export const createClinicSchedule = async (data: ClinicSchedule) => {
  return apiRequest("ClinicSchedule", "POST", data);
};
export const updateClinicSchedule = async (data: ClinicSchedule) => {
  return apiRequest("ClinicSchedule", "PUT", {
    where: {
      id: data.id,
    },
    data,
  });
};
export const deleteClinicSchedule = async (id: string) => {
  return apiRequest("ClinicSchedule", "DELETE", {
    where: {
      id,
    },
  });
};
