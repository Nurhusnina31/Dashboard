import api from "./api";

export type Notification = {
  id: string;
  deviceId: string | null;
  deviceName: string;
  oizomDeviceId: string | null;
  location: string | null;
  type: string;
  createdAt: string;
  readAt: string | null;
};

// Fetch saved alerts and the unread total through the shared authenticated API client.
export async function getNotifications(signal: AbortSignal) {
  const response = await api.get<{
    data: { notifications: Notification[]; unreadCount: number };
  }>("/notifications", { signal });
  return response.data.data;
}

// Send an alert ID to mark one as read, or omit it to mark all as read.
export async function readNotifications(id?: string) {
  await api.put(id ? `/notifications/${id}/read` : "/notifications/read");
}
