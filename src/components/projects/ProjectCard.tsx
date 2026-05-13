import { Link } from "react-router-dom";
import { Calendar, Lock, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import { StatusBadge, isOverdue, ProjectStatus } from "./StatusBadge";

export type ProjectRow = {
  id: string;
  name: string;
  description: string | null;
  cover_image: string | null;
  start_date: string | null;
  end_date: string | null;
  status: ProjectStatus;
  visibility: "public" | "restricted";
};

export const ProjectCard = ({ p }: { p: ProjectRow }) => {
  const overdue = isOverdue(p.end_date, p.status);
  return (
    <Link to={`/projects/${p.id}`} className="group block relative overflow-hidden rounded-xl border border-border bg-card hover:border-gold/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
      <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
        {p.cover_image ? (
          <img src={p.cover_image} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="w-full h-full grid place-items-center text-muted-foreground text-xs uppercase tracking-widest">No image</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <StatusBadge status={p.status} overdue={overdue} />
        </div>
        {p.visibility === "restricted" && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full bg-ink/80 text-bone border border-gold/30">
            <Lock size={10} /> Restricted
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-bone leading-tight mb-2 group-hover:text-gold transition-colors flex items-start justify-between gap-2">
          <span>{p.name}</span>
          <ArrowUpRight size={18} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
        </h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Calendar size={12} className="text-gold" />
            {p.start_date ? format(new Date(p.start_date), "MMM yyyy") : "TBD"}
            {" → "}
            {p.end_date ? format(new Date(p.end_date), "MMM yyyy") : "TBD"}
          </span>
        </div>
      </div>
    </Link>
  );
};