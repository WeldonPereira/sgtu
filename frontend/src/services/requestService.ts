import { api } from "./api";

export async function createRequest(formData: FormData) {
  const response = await api.post("/requests", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function getMyRequest() {
  const response = await api.get("/requests/my");
  return response.data;
}

export async function getAllRequests() {
  const response = await api.get("/requests");
  return response.data;
}

export async function approveRequest(id: string) {
  const response = await api.patch(`/requests/${id}/approve`);
  return response.data;
}

export async function rejectRequest(id: string, reason: string) {
  const response = await api.patch(`/requests/${id}/reject`, { reason });
  return response.data;
}
