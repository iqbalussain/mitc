import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Calendar, Lock, ArrowLeft } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Slideshow } from "@/components/projects/Slideshow";
import { StatusBadge, isOverdue, ProjectStatus } from "@/components/projects/StatusBadge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["project", id, !!user],
    queryFn: async () => {
      const { data: project, error } = await supabase
        .from("moe_projects")
        .select("id,name,description,cover_image,start_date,end_date,status,visibility")
        .eq("id", id!)
        .maybeSingle();
      if (error) throw error;
      if (!project) return null;
      const { data: imgs } = await supabase
        .from("moe_project_images")
        .select("image_url,sort_order")
        .eq("project_id", id!)
        .order("sort_order", { ascending: true });
      return { project, images: imgs?.map((i) => i.image_url) ?? [] };
    },
    enabled: !!id,
  });

  if (isLoading) return <Layout><div className="container py-20 text-muted-foreground">Loading…</div></Layout>;
  if (!data?.project) return <Layout><div className="container py-20 text-center"><p className="text-muted-foreground mb-4">Project not found.</p><Link to="/projects" className="text-gold">Back to projects</Link></div></Layout>;

  const { project, images } = data;
  const restricted = project.visibility === "restricted" && !user;
  const status = project.status as ProjectStatus;
  const overdue = isOverdue(project.end_date, status);

  // Restricted + anon: cover only
  const galleryImages = restricted
    ? (project.cover_image ? [project.cover_image] : [])
    : (images.length ? images : project.cover_image ? [project.cover_image] : []);

  return (
    <Layout>
      <section className="container py-12 md:py-20 max-w-6xl">
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold mb-6"><ArrowLeft size={14} /> All projects</Link>

        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <StatusBadge status={status} overdue={overdue} />
              {project.visibility === "restricted" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-full bg-ink/80 text-bone border border-gold/30"><Lock size={10} /> Restricted</span>
              )}
            </div>
            <h1 className="font-display text-4xl md:text-6xl text-bone leading-tight">{project.name}</h1>
          </div>
        </div>

        <Slideshow images={galleryImages} alt={project.name} />

        {restricted && (
          <div className="mt-6 p-6 rounded-xl border border-gold/40 bg-gold/5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl text-bone mb-1">This is a restricted project</h3>
              <p className="text-sm text-muted-foreground">Sign in to view the full gallery and details.</p>
            </div>
            <Button asChild className="gradient-gold text-ink font-semibold"><Link to="/auth">Sign in</Link></Button>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="md:col-span-2 p-6 rounded-xl border border-border bg-card">
            <h2 className="font-display text-2xl text-bone mb-3">About this project</h2>
            <p className="text-muted-foreground whitespace-pre-line leading-relaxed">{project.description || "No description provided."}</p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-display text-xl text-bone">Timeline</h3>
            <Timeline label="Start date" value={project.start_date} />
            <Timeline label="Expected end" value={project.end_date} highlight={overdue} />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Status</div>
              <StatusBadge status={status} overdue={overdue} />
            </div>
            <ProgressBar status={status} overdue={overdue} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

const Timeline = ({ label, value, highlight }: { label: string; value: string | null; highlight?: boolean }) => (
  <div>
    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</div>
    <div className={`flex items-center gap-2 ${highlight ? "text-red-400" : "text-bone"}`}>
      <Calendar size={14} className="text-gold" />
      {value ? format(new Date(value), "PP") : "Not set"}
    </div>
  </div>
);

const ProgressBar = ({ status, overdue }: { status: ProjectStatus; overdue: boolean }) => {
  const pct = status === "completed" ? 100 : status === "in_progress" ? 60 : status === "on_hold" ? 30 : 5;
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Progress</div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div className={`h-full transition-all ${overdue ? "bg-red-500" : "gradient-gold"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

export default ProjectDetail;