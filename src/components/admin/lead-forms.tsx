"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useActionState, useRef } from "react";
import { addLeadNote, deleteLeadNote, updateLead } from "@/app/admin/actions";
import { btn } from "@/components/admin/ui";
import { leadStatuses, statusLabels, type LeadStatus } from "@/lib/validation";

export function LeadStatusForm({ leadId, status, qualified, followUpAt }: { leadId: string; status: LeadStatus; qualified: boolean; followUpAt: string | null }) {
  const [state, action, pending] = useActionState(updateLead.bind(null, leadId), undefined);
  return (
    <form action={action} className="space-y-4 p-5">
      <div>
        <label htmlFor="status" className="label">Lead status</label>
        <select id="status" name="status" defaultValue={status} className="input py-2.5">
          {leadStatuses.map((s) => (
            <option key={s} value={s}>
              {statusLabels[s]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="follow_up_at" className="label">Follow-up date</label>
        <input id="follow_up_at" name="follow_up_at" type="date" defaultValue={followUpAt ? followUpAt.slice(0, 10) : ""} className="input py-2.5" />
      </div>
      <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
        <input type="checkbox" name="qualified" defaultChecked={qualified} className="size-4 accent-sky-500" /> Mark as qualified lead
      </label>
      <button disabled={pending} className={`${btn.primary} w-full`}>
        {pending && <Loader2 className="size-4 animate-spin" />} Save changes
      </button>
      {state?.message && <p className="text-sm text-emerald-600">{state.message}</p>}
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}

export function AddNoteForm({ leadId }: { leadId: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(async (prev: Awaited<ReturnType<typeof addLeadNote>> | undefined, fd: FormData) => {
    const res = await addLeadNote(leadId, prev, fd);
    if (res.ok) formRef.current?.reset();
    return res;
  }, undefined);
  return (
    <form ref={formRef} action={action} className="space-y-3 p-5">
      <label htmlFor="note" className="sr-only">Internal note</label>
      <textarea id="note" name="note" rows={3} placeholder="Add an internal note (only visible to admins)..." className="input resize-none" />
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-red-600">{state?.error}</span>
        <button disabled={pending} className={btn.primary}>
          {pending && <Loader2 className="size-4 animate-spin" />} Add note
        </button>
      </div>
    </form>
  );
}

export function DeleteNoteButton({ leadId, noteId }: { leadId: string; noteId: string }) {
  return (
    <form action={deleteLeadNote.bind(null, leadId, noteId)}>
      <button className="text-slate-400 transition hover:text-red-600" aria-label="Delete note" title="Delete note">
        <Trash2 className="size-3.5" />
      </button>
    </form>
  );
}
