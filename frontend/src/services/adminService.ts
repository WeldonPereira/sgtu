import { api } from "./api";

export async function getDashboardStats() {
  const response = await api.get("/admin/stats");
  return response.data;
}

export async function getAllRequests() {
  const response = await api.get("/admin/requests");
  return response.data;
}

export async function approveRequest(id: string) {
  const response = await api.patch(`/admin/requests/${id}/approve`);
  return response.data;
}

export async function rejectRequest(id: string, reason: string) {
  const response = await api.patch(`/admin/requests/${id}/reject`, { reason });
  return response.data;
}
