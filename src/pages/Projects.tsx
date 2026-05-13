import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/site/Layout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ProjectCard, ProjectRow } from "@/components/projects/ProjectCard";
import { supabase } from "@/integrations/supabase/client";
import { ProjectStatus } from "@/components/projects/StatusBadge";

const filters = ["All", "Not Started", "In Progress", "Completed", "On Hold"] as const;
const statusMap: Record<string, ProjectStatus | "all"> = {
  "All": "all", "Not Started": "not_started", "In Progress": "in_progress", "Completed": "completed", "On Hold": "on_hold",
};

const Projects = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const { data, isLoading } = useQuery({
    queryKey: ["projects-list"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("moe_projects")
        .select("id,name,description,cover_image,start_date,end_date,status,visibility")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as ProjectRow[];
    },
  });

  const list = useMemo(() => {
    if (!data) return [];
    const s = statusMap[filter];
    return s === "all" ? data : data.filter((p) => p.status === s);
  }, [data, filter]);

  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <Reveal>
          <SectionHeading eyebrow="Our Projects" title="Projects portfolio" subtitle="Browse our public projects. Sign in to view restricted galleries." />
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${filter === f ? "gradient-gold text-ink border-transparent font-semibold" : "border-border text-bone/80 hover:border-gold hover:text-gold"}`}>
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        {isLoading ? (
          <div className="text-center text-muted-foreground py-20">Loading projects…</div>
        ) : list.length === 0 ? (
          <div className="text-center text-muted-foreground py-20 border border-dashed border-border rounded-xl">No projects yet.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={i * 50}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Projects;
