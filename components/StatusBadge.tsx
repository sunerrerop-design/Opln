import type { LeadStatus } from "@/lib/supabase";

const COLORS: Record<LeadStatus, string> = {
  new: "bg-gray-100 text-gray-700",
  contacted: "bg-blue-100 text-blue-700",
  interested: "bg-amber-100 text-amber-800",
  closed: "bg-emerald-100 text-emerald-700",
  rejected: "bg-rose-100 text-rose-700",
};

const LABELS: Record<LeadStatus, string> = {
  new: "ใหม่",
  contacted: "ติดต่อแล้ว",
  interested: "สนใจ",
  closed: "ปิดดีล",
  rejected: "ไม่สนใจ",
};

export default function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${COLORS[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}

export const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = (
  Object.keys(LABELS) as LeadStatus[]
).map((s) => ({ value: s, label: LABELS[s] }));
