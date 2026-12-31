import { useState } from "react";
import { CheckCheck, MapPin, Power, X } from "lucide-react";
import type { Notification } from "../../services/notification.service";

type Props = {
  isOpen: boolean;
  notifications: Notification[];
  unreadCount: number;
  error: string | null;
  isLoading: boolean;
  isSaving: boolean;
  onClose: () => void;
  onMarkAllRead: () => void;
  onNotificationClick: (id: string) => void;
};

const dateTime = new Intl.DateTimeFormat("en-MY", { dateStyle: "medium", timeStyle: "short" });

const day = new Intl.DateTimeFormat("en-MY", { timeZone: "Asia/Kuala_Lumpur" });
const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "always" });

function formatAlertTime(timestamp: Date) {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp.getTime()) / 60_000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return relativeTime.format(-minutes, "minute");
  if (minutes < 1_440) return relativeTime.format(-Math.floor(minutes / 60), "hour");
  if (minutes < 10_080) return relativeTime.format(-Math.floor(minutes / 1_440), "day");
  return dateTime.format(timestamp);
}

export default function NotificationDropdown({
  isOpen, notifications, unreadCount, error, isLoading, isSaving,
  onClose, onMarkAllRead, onNotificationClick,
}: Props) {
  const [unreadOnly, setUnreadOnly] = useState(false);
  if (!isOpen) return null;

  const today = day.format(new Date());
  const visible = unreadOnly ? notifications.filter(({ readAt }) => readAt === null) : notifications;
  // Group saved device actions by their Malaysia calendar day.
  const groups = [
    { label: "Today", items: visible.filter(({ createdAt }) => day.format(new Date(createdAt)) === today) },
    { label: "Earlier", items: visible.filter(({ createdAt }) => day.format(new Date(createdAt)) !== today) },
  ];

  return (
    <section id="notification-dropdown" aria-label="Notifications"
      className="absolute right-0 z-40 mt-3 w-[25rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl max-sm:fixed max-sm:inset-x-4 max-sm:top-16 max-sm:w-auto">
      <header className="border-b border-slate-200 px-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
            Notifications
            {unreadCount > 0 && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800">{unreadCount} new</span>}
          </h2>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button type="button" onClick={onMarkAllRead} disabled={isSaving}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50 disabled:opacity-50">
                <CheckCheck size={15} aria-hidden="true" /> Mark all as read
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close notifications"
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100"><X size={17} /></button>
          </div>
        </div>
        <p className="mt-1 text-xs text-slate-600">Device updates</p>
        <div className="flex gap-2 py-3" role="group" aria-label="Filter notifications">
          {([false, true] as const).map((value) => (
            <button key={String(value)} type="button" aria-pressed={unreadOnly === value}
              onClick={() => setUnreadOnly(value)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${unreadOnly === value ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              {value ? `Unread (${unreadCount})` : "All"}
            </button>
          ))}
        </div>
      </header>
      {error && <p role="alert" className="px-4 pt-3 text-sm text-red-700">{error}</p>}

      <div className="max-h-[min(24rem,60vh)] overflow-y-auto">
        {groups.filter(({ items }) => items.length > 0).map(({ label, items }) => (
          <section key={label} aria-label={label}>
            <h3 className="bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600">{label}</h3>
            <ul className="divide-y divide-slate-100">
              {items.map((notification) => {
                const device = notification.oizomDeviceId ? `Device ${notification.oizomDeviceId}` : notification.deviceName;
                // Use the saved event type so past alerts keep their original wording.
                const enabled = notification.type === "DEVICE_ENABLED";
                const action = enabled ? "enabled" : "disabled";
                const title = enabled ? "Device Enabled" : "Device Disabled";
                const message = `${device} has been ${action} by the administrator.`;
                const timestamp = new Date(notification.createdAt);
                const unread = notification.readAt === null;

                return (
                  <li key={notification.id}>
                    <button type="button" disabled={isSaving || !unread}
                      onClick={() => onNotificationClick(notification.id)}
                      aria-label={`${message}${unread ? " Mark as read." : ""}`}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left ${unread ? "bg-blue-50/70 hover:bg-blue-50" : "bg-white"}`}>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${enabled ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>
                        <Power size={17} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-slate-800">{title}</span>
                        <span className="mt-0.5 block break-words text-sm text-slate-700">{message}</span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-600">
                          {notification.location && <span className="inline-flex items-center gap-1"><MapPin size={13} aria-hidden="true" />{notification.location}</span>}
                          <time dateTime={notification.createdAt} title={dateTime.format(timestamp)}>
                            {formatAlertTime(timestamp)}
                          </time>
                        </span>
                      </span>
                      {unread && <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-blue-600" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {!visible.length && !error && (
          <p className="px-4 py-7 text-center text-sm text-slate-500" role="status">
            {isLoading ? "Loading notifications…" : unreadOnly ? "No unread notifications." : "No device updates yet."}
          </p>
        )}
      </div>
    </section>
  );
}
