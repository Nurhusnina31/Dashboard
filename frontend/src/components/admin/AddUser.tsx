import { useState, type FormEvent } from "react";
import type { NewUser } from "../../services/user.service";
import Drawer from "../widgets/DrawerPanel";

type Props = {
  isSaving: boolean;
  error: string | null;
  onClose: () => void;
  onSave: (draft: NewUser) => void;
};

const fields = [
  { key: "fullName", label: "Name", type: "text", required: true, maxLength: 255 },
  { key: "email", label: "Email", type: "email", required: true, maxLength: 255 },
  { key: "password", label: "Initial Password (at least 12 characters)", type: "password", required: true, maxLength: 72 },
  { key: "companyName", label: "Company Name", type: "text", maxLength: 255 },
  { key: "organizationName", label: "Organization Name", type: "text", maxLength: 255 },
  { key: "contact", label: "Contact", type: "tel", maxLength: 64 },
] as const;

export default function AddUser({ isSaving, error, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<NewUser>({
    fullName: "", email: "", password: "", role: "user",
    companyName: "", organizationName: "", contact: "",
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isSaving) onSave(draft);
  }

  const inputStyle = "min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal";

  return (
    <Drawer isOpen onClose={onClose} title="Add User" footer={
      <div className="flex justify-end gap-2">
        <button type="button" disabled={isSaving} onClick={onClose}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-50">Cancel</button>
        <button type="submit" form="add-user-form" disabled={isSaving}
          className="rounded-lg bg-[#183b70] px-4 py-2 text-sm text-white disabled:opacity-50">
          {isSaving ? "Creating..." : "Create User"}
        </button>
      </div>
    }>
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      <form id="add-user-form" onSubmit={submit}>
        <fieldset disabled={isSaving} className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ key, label, type, maxLength }) => (
            <label className="grid gap-1.5 text-sm font-medium text-slate-700" key={key}>
              {label}
              <input type={type} className={inputStyle} value={draft[key]} maxLength={maxLength}
                required={key === "fullName" || key === "email" || key === "password"}
                minLength={key === "password" ? 12 : undefined}
                autoComplete={key === "password" ? "new-password" : undefined}
                onChange={(event) => setDraft((current) => ({ ...current, [key]: event.target.value }))}
              />
            </label>
          ))}
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Role
            <select className={inputStyle} value={draft.role}
              onChange={(event) => {
                const role = event.target.value === "admin" ? "admin" : "user";
                setDraft((current) => ({ ...current, role }));
              }}>
              <option value="user">User</option>
              <option value="admin">Administrator</option>
            </select>
          </label>
        </fieldset>
      </form>
    </Drawer>
  );
}
