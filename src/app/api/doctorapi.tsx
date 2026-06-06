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

  console.log("Doctor registration response:", result);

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

  console.log("LOGIN RESPONSE =====>", result);

  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }

  return result;
};

export const getDoctor = async (id: string) => {
  return apiRequest("doctors", "GET", { id });
};
export const getDegree = async () => {
  return apiRequest("DoctorDegree?page=1&limit=100", "GET");
};
export const getSpecialization = async () => {
  return apiRequest("Specialization?page=1&limit=100", "GET");
};

// Insert personal info for existing doctor (by id)
// export const insertDoctor = async (id: string, data: DoctorData) => {
//   return apiRequest("doctors", "PUT", {
//     where: { id },
//     data,
//   });
// };

export const insertDoctor = async (id: string | null, data: DoctorData) => {
  return apiRequest("doctors", "Post", {
    where: { id: id },
    data,
  });
};

// Update doctor (partial fields)
export const updateDoctor = async (id: string, data: Partial<DoctorData>) => {
  return apiRequest("doctors", "PUT", {
    where: { id: id },
    data,
  });
};
