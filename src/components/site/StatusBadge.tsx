import { statusLabel, type Status } from "@/lib/mock-data";

const styles: Record<Status, string> = {
  applied: "bg-applied/10 text-applied ring-applied/20",
  shortlisted: "bg-shortlisted/10 text-shortlisted ring-shortlisted/20",
  interview: "bg-interview/10 text-interview ring-interview/25",
  selected: "bg-selected/10 text-selected ring-selected/25",
  rejected: "bg-rejected/10 text-rejected ring-rejected/20",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {statusLabel[status]}
    </span>
  );
}


