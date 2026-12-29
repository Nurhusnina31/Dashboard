import api from "./api";

export type ActivityLog = {
  id: string;
  userName: string;
  userRole: string;
  targetName: string;
  action: string;
  module: string;
  status: string;
  changedFields: string[];
  createdAt: string;
};

type ActivityList = {
  logs: ActivityLog[];
  total: number;
  totalPages: number;
  userName: string | null;
};

export async function getActivityLogs(query: string, page: number, signal: AbortSignal) {
  const params = new URLSearchParams(query);
  params.set("page", String(page));
  const response = await api.get<{ data: ActivityList }>("/activity-logs", { params, signal });
  return response.data.data;
}
