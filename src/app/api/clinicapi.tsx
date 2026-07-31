import {
  ClinicPayload,
  ClinicSchedulePayload,
  ClinicShiftPayload,
} from "@/src/component/interfaces/wecurify";
import { AppointmentStatus } from "@/src/generated/prisma/enums";
// import type { AppointmentStatus } from "@/src/generated/prisma/client";
import apiRequest, { BASE_URL } from "@/src/lib/apirequest";

export const insertClinic = async (data: ClinicPayload) => {
  return await apiRequest("Clinic", "POST", data);
};
export const updateClinic = async (data: ClinicPayload) => {
  if (!data.id) {
    throw new Error("Clinic ID is required for update");
  }

  return await apiRequest("Clinic", "PUT", {
    where: {
      id: data.id,
    },

    data,
  });
};
export const getAllClinics = () => apiRequest("Clinic", "GET");

export const getDocorClinics = (docId: string) => {
  return apiRequest(`Clinic?docId=${docId}`, "GET");
};
export const getClinicById = async (clinicId: string) => {
  return apiRequest(`Clinic?id=${clinicId}`, "GET");
};

interface UploadDocumentParams {
  file: File;
  folder: string;
  docType: string;
  entityType: "CLINIC" | "CONSULTATION" | "DOCTOR";
  entityId: string;
  fileId?: string;
}

export async function uploadDocument(params: UploadDocumentParams) {
  const formData = new FormData();
  formData.append("file", params.file);
  formData.append("folder", params.folder);
  formData.append("docType", params.docType);
  formData.append("entityType", params.entityType);
  formData.append("entityId", params.entityId);

  if (params.fileId) {
    formData.append("fileId", params.fileId);
  }

  try {
    const response = await fetch(`${BASE_URL}/imagekit`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Upload failed");
    }

    //console.log("api--------", data);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function deleteDocument(
  fileId: string,
  entityType: "CLINIC" | "CONSULTATION" | "DOCTOR",
  fileUrl: string,
) {
  try {
    const response = await fetch(`${BASE_URL}/imagekit`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileId, fileUrl, entityType }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Delete failed");
    }

    return data; // { success: true }
  } catch (error) {
    throw error;
  }
}

// this is api function to get documents by entity id just pass field name( like ClinicId,doctorId) as search params
export const getDocuments = async ({
  fieldName,
  entityId,
}: {
  fieldName: string;
  entityId: string;
}) => {
  return apiRequest(`Document?${fieldName}=${entityId}`, "GET");
};

export const updateClinicInfo = async (
  id: string,
  payload: {
    clinicName: string;
    address: string;
    clinicNumber: string;
    accountNumber: string;
    IFSCcode: string;
  },
) => {
  return apiRequest(`Clinic`, "PUT", {
    where: { id: id },
    data: payload,
  });
};

export const updateClinicServices = async (
  clinicId: string,
  serviceIds: string[],
) => {
  return apiRequest(`ClinicService`, "PUT", {
    where: { id: clinicId },
    data: serviceIds,
  });
};

export const createClinicSchedule = async (data: ClinicSchedulePayload) => {
  return apiRequest("ClinicSchedule", "POST", data);
};

export const getClinicScheduleById = async (id: string) => {
  return apiRequest(`ClinicSchedule?id=${id}`, "GET");
};
export const getAppointmetById = async (id: string) => {
  return apiRequest(`Appointment?id=${id}`, "GET");
};

export const createShift = async (data: ClinicShiftPayload) => {
  return apiRequest("ClinicShift", "POST", data);
};

export const updateShift = async (
  shiftId: string,
  data: ClinicShiftPayload,
) => {
  return apiRequest("ClinicShift", "PUT", {
    where: {
      id: shiftId,
    },
    data,
  });
};

export const deleteShift = async (shiftId: string) => {
  return apiRequest("ClinicShift", "DELETE", {
    where: {
      id: shiftId,
    },
  });
};

export const createSlot = async (data: {
  shiftId: string;
  startTime: string;
  endTime: string;
}) => {
  return apiRequest("ClinicSlots", "POST", data);
};

export const updateSlot = async (
  slotId: string,
  data: {
    startTime: string;
    endTime: string;
  },
) => {
  return apiRequest("ClinicSlots", "PUT", {
    where: {
      id: slotId,
    },
    data,
  });
};

export const deleteSlot = async (slotId: string) => {
  return apiRequest("ClinicSlots", "DELETE", {
    where: {
      id: slotId,
    },
  });
};

export const getScheduleByClinic = async (clinicId: string) => {
  return apiRequest(`ClinicSchedule?clinicId=${clinicId}`, "GET");
};
export const getSlotByShiftId = async (shiftId: string) => {
  return apiRequest(`ClinicSlots?shiftId=${shiftId}`, "GET");
};
export const getShiftBySchedule = async (scheduleId: string) => {
  return apiRequest(`ClinicShift?scheduleId=${scheduleId}`, "GET");
};

export const updateSlotStatus = async (
  id: string,
  data: {
    isBooked?: boolean;
  },
) => {
  return apiRequest(`ClinicSlots`, "PUT", {
    where: { id: id },
    data: data,
  });
};

export const createAppointment = async (data: {
  clinicId: string;
  slotId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
}) => {
  return apiRequest(`Appointment`, "POST", data);
};

export const getDoctorAppointments = async (id: string) => {
  return apiRequest(`Appointment?doctorId=${id}`, "GET");
};

export const getClinicAppointmets = async (id: string) => {
  return apiRequest(`Appointment?clinicId=${id}`, "GET");
};

export const getClinicAppointmetsWithStatus = async (
  id: string,
  status: string,
) => {
  return apiRequest(`Appointment?clinicId=${id}&status=${status}`, "GET")
};

export const getDoctorAppointmentsByClinic = async (
  did: string,
  cid: string,
) => {
  return apiRequest(`Appointment`, "GET", {
    where: { clinicId: cid, doctorId: did },
  });
};
export const updateAppointmentStatus = async (
  status: AppointmentStatus,
  aptId: string,
) => {
  return apiRequest(`Appointment`, "PUT", {
    where: { id: aptId },
    data: { status: status },
  });
};

export const getDoctorAppointmentsWithStatus = async (
  doctorId: string,
  status: string,
) => {
  return apiRequest(`Appointment?status=${status}&doctorId=${doctorId}`, "GET");
};

export const deleteAppointment = (id: string) =>
  apiRequest(`Appointment`, "DELETE", {
    where: { id: id },
  });
