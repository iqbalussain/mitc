import { cn } from "@/lib/utils";

export type ProjectStatus = "not_started" | "in_progress" | "completed" | "on_hold";

const map: Record<ProjectStatus, { label: string; cls: string }> = {
  not_started: { label: "Not Started", cls: "bg-muted text-muted-foreground border-border" },
  in_progress: { label: "In Progress", cls: "bg-gold/15 text-gold border-gold/40" },
  completed: { label: "Completed", cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40" },
  on_hold: { label: "On Hold", cls: "bg-amber-500/15 text-amber-400 border-amber-500/40" },
};

export const StatusBadge = ({ status, overdue, className }: { status: ProjectStatus; overdue?: boolean; className?: string }) => {
  const m = map[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-full border font-semibold", m.cls, overdue && "ring-1 ring-red-500/60", className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", status === "in_progress" ? "bg-gold animate-pulse" : status === "completed" ? "bg-emerald-400" : status === "on_hold" ? "bg-amber-400" : "bg-muted-foreground")} />
      {m.label}{overdue && " · Overdue"}
    </span>
  );
};

export const isOverdue = (endDate: string | null, status: ProjectStatus) =>
  !!endDate && status !== "completed" && new Date(endDate) < new Date();