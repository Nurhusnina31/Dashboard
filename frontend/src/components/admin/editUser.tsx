import { useState, type FormEvent } from "react";
import type { SystemUser, UserEdit } from "../../types/user";
import Drawer from "../widgets/DrawerPanel";

type EditUserProps = {
  user: SystemUser;
  isSaving: boolean;
  error: string | null;
  onClose: () => void;
  onSave: (draft: UserEdit) => void;
};

export default function EditUser({ user, isSaving, error, onClose, onSave }: EditUserProps) {
  const [draft, setDraft] = useState<UserEdit>({
    name: user.name,
    companyName: user.companyName,
    organizationName: user.organizationName,
    contact: user.contact,
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isSaving) onSave(draft);
  }

  const fields = [
    { key: "name", label: "Name", max: 255 },
    { key: "companyName", label: "Company Name", max: 255 },
    { key: "organizationName", label: "Organization Name", max: 255 },
    { key: "contact", label: "Contact", max: 64 },
  ] as const;

  return (
    <Drawer
      isOpen
      onClose={onClose}
      title="Edit User"
      footer={
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} disabled={isSaving}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-50">
            Cancel
          </button>
          <button type="submit" form="edit-user-form" disabled={isSaving}
            className="rounded-lg bg-[#183b70] px-4 py-2 text-sm text-white disabled:opacity-50">
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      }
    >
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      <form id="edit-user-form" onSubmit={submit}>
        <fieldset disabled={isSaving} className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
            Email
            <input
              type="email"
              value={user.email}
              readOnly
              className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-normal text-slate-600"
            />
          </label>
          {fields.map(({ key, label, max }) => (
            <label key={key} className="grid gap-1.5 text-sm font-medium text-slate-700">
              {label}
              <input
                value={draft[key]}
                onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}
                required={key === "name"}
                maxLength={max}
                className="min-w-0 rounded-lg border border-slate-300 px-3 py-2 font-normal"
              />
            </label>
          ))}
        </fieldset>
      </form>
    </Drawer>
  );
}
