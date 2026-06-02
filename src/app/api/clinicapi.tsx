import { ClinicPayload } from "@/src/component/constants/wecurify";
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

export const getClinicById = async (clinicId: string) => {
  return apiRequest(`Clinic?id=${clinicId}`, "GET");
};

interface UploadDocumentParams {
  file: File;
  folder: string;
  docType: string;
  entityType: "CLINIC" | "CONSULTATION";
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
  } catch (error: any) {
    console.error("uploadDocument error:", error);
    throw error;
  }
}

export async function deleteDocument(
  fileId: string,
  entityType: "CLINIC" | "CONSULTATION",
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
  } catch (error: any) {
    console.error("deleteDocument error:", error);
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
