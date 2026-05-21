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
  patientName: string; // later replace with patient Id by creating relation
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
