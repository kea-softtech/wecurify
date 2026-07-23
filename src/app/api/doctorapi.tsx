import type {
  AddMedicine,
  EducationForm,
  ExperienceForm,
  Treatment,
} from "@/src/component/interfaces/wecurify";
import apiRequest from "@/src/lib/apirequest";

export interface DoctorData {
  name: string;
  gender: string;
  personalEmail: string;
  address: string;
  bio?: string;
  role: string;
  namespace?: string;
  photo?: string;
}

export const registerDoctor = async (data: {
  mobile: string;
  mpin: string;
}) => {
  const res = await fetch("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Doctor registration failed");
  }

  return result;
};

export const loginDoctor = async (data: { mobile: string; mpin: string }) => {
  const res = await fetch("/api/auth/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }
  return result;
};

export const getDoctor = async (id: string) => {
  return apiRequest("doctors", "GET", { id });
};

export const getChildDoctor = async (parentDoctorId: string) => {
  return apiRequest(`doctors?parentDoctorId=${parentDoctorId}`, "GET");
};

export const getDegree = async () => {
  return apiRequest("DoctorDegree?page=1&limit=100", "GET");
};
export const getSpecialization = async () => {
  return apiRequest("specialization?page=1&limit=100", "GET");
};

export const insertDoctor = async (id: string | null, data: DoctorData) => {
  return apiRequest("doctors", "Post", {
    where: { id: id },
    data,
  });
};

export const updateDoctor = async (id: string, data: Partial<DoctorData>) => {
  return apiRequest("doctors", "PUT", {
    where: { id: id },
    data,
  });
};
export const addEducation = async (doctorId: string, form: EducationForm) => {
  return apiRequest("DoctorEducation", "Post", {
    doctorId,
    degreeId: form.degreeId,
    specializationId: form.specializationId,
    college: form.college,
    completionYear: Number(form.completionYear),
  });
};

export const addExperience = async (doctorId: string, form: ExperienceForm) => {
  return apiRequest("DoctorExperience", "Post", {
    doctorId,
    startYear: new Date(form.startYear),
    endYear: new Date(form.endYear),
    clinic: form.clinic,
    description: form.description,
  });
};

export const createTreatment = async (payload: Treatment) => {
  const response = await apiRequest("Treatment", "Post", payload);
  return response.data;
};
export const addMedicine = async (payload: AddMedicine) => {
  const response = await apiRequest("DoctorMedicine", "Post", payload);
  return response.data;
};

export const getDoctorEducation = async (id: string) => {
  return apiRequest(`DoctorEducation?doctorId=${id}`, "GET");
};

export const getDoctorExperience = async (id: string) => {
  return apiRequest(`DoctorExperience?doctorId=${id}`, "GET");
};

export const deleteEducation = async (id: string) => {
  return apiRequest(`DoctorEducation`, "DELETE", {
    where: { id: id },
  });
};

export const deleteExperience = async (id: string) => {
  return apiRequest(`DoctorExperience`, "DELETE", {
    where: { id: id },
  });
};
