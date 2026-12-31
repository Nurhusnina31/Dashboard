import type { Device, Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma";

export async function notifyDeviceStatusChange(
  tx: Prisma.TransactionClient,
  device: Pick<Device, "id" | "name" | "userId">,
  type: "DEVICE_DISABLED" | "DEVICE_ENABLED",
) {
  // The OR query returns one row per recipient, even if the assigned user is also an admin.
  const recipients = await tx.user.findMany({
    where: { OR: [{ id: device.userId }, { userRole: { is: { roleId: "admin" } } }] },
    select: { id: true },
  });
  await tx.notification.createMany({
    data: recipients.map(({ id }) => ({
      recipientUserId: id,
      deviceId: device.id,
      deviceName: device.name,
      type,
    })),
  });
}

export async function getNotifications(recipientUserId: string, role: string) {
  const [notifications, unreadCount] = await prisma.$transaction([
    prisma.notification.findMany({
      where: { recipientUserId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: 50,
      select: {
        id: true, deviceId: true, deviceName: true, type: true, createdAt: true, readAt: true,
        device: { select: { oizomDeviceId: true, location: true, userId: true } },
      },
    }),
    prisma.notification.count({ where: { recipientUserId, readAt: null } }),
  ], { isolationLevel: "RepeatableRead" });
  return {
    notifications: notifications.map(({ device, ...notification }) => {
      // Old notifications keep their saved name, and current metadata follows device access.
      const visibleDevice = role === "admin" || device?.userId === recipientUserId ? device : null;
      return {
        ...notification,
        oizomDeviceId: visibleDevice?.oizomDeviceId ?? null,
        location: visibleDevice?.location ?? null,
      };
    }),
    unreadCount,
  };
}

export async function markNotificationsRead(recipientUserId: string, id?: string) {
  // Scope writes by recipient and preserve the first read timestamp.
  await prisma.notification.updateMany({
    where: { recipientUserId, readAt: null, ...(id ? { id } : {}) },
    data: { readAt: new Date() },
  });
}
