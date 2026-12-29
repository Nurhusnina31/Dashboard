import type { ActivityLog } from "../../services/activityLog.service";

const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kuala_Lumpur" });
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export default function ActivityLogRow({ log }: { log: ActivityLog }) {
  const timestamp = new Date(log.createdAt);
  const fields = log.changedFields.map((field) =>
    field.replace(/([A-Z])/g, " $1").toLowerCase(),
  );
  const subject = log.action === "Update Profile" ? "Own profile" : log.targetName;

  return (
    <tr className="border-b border-slate-100 text-xs text-slate-700">
      <td className="px-3 py-3 font-medium">{log.userName}</td>
      <td className="px-3 py-3">{log.userRole}</td>
      <td className="px-3 py-3 font-medium">{log.action}</td>
      <td className="px-3 py-3"><span className="rounded-md bg-slate-100 px-2 py-1">{log.module}</span></td>
      <td className="px-3 py-3">
        {subject}{fields.length > 0 && <span className="block text-slate-500">{fields.join(", ")}</span>}
      </td>
      <td className="px-3 py-3">
        <span className={`rounded-full px-2 py-1 ${log.status === "Success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {log.status}
        </span>
      </td>
      <td className="whitespace-nowrap px-3 py-3">{day.format(timestamp)}</td>
      <td className="whitespace-nowrap px-3 py-3">{time.format(timestamp)}</td>
    </tr>
  );
}
