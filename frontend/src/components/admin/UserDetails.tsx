import { Link } from "react-router-dom";
import { Activity, Pencil } from "lucide-react";
import type { SystemUser } from "../../types/user";
import Drawer from "../widgets/DrawerPanel";

type UserDetailsProps = {
  user: SystemUser;
  onClose: () => void;
  onEdit: () => void;
};

export default function UserDetails({ user, onClose, onEdit }: UserDetailsProps) {
  const rows = [
    ["Name", user.name],
    ["Company Name", user.companyName],
    ["Organization Name", user.organizationName],
    ["Email", user.email],
    ["Contact", user.contact],
    ["Role", user.role],
    ["Created At", user.createdAt],
    ["Last Login", user.lastLogin],
  ];

  return (
    <Drawer
      isOpen
      onClose={onClose}
      title="User Details"
      footer={
        <div className="grid gap-2">
          <button type="button" onClick={onEdit}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#183b70] px-4 py-2.5 text-sm font-medium text-white">
            <Pencil size={15} aria-hidden="true" /> Edit User
          </button>
          <Link to={`/admin/activity-logs?user=${user.id}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700">
            <Activity size={15} aria-hidden="true" /> View Activity
          </Link>
          <button type="button" disabled
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-500">
            {user.status === "Active" ? "Disable User" : "Activate User"}
          </button>
        </div>
      }
    >
      <div className="mb-5 flex items-center gap-4">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg font-semibold text-[#183b70]">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <p className="break-words font-semibold text-slate-700">{user.name}</p>
        <span className={`ml-auto rounded-full px-2.5 py-1 text-xs font-medium ${user.status === "Active" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}>
          {user.status}
        </span>
      </div>
      <dl className="divide-y divide-slate-100">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2.5 text-sm">
            <dt className="text-slate-500">{label}</dt>
            <dd className="break-words text-slate-700">{value || "Not set"}</dd>
          </div>
        ))}
      </dl>
    </Drawer>
  );
}
