import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ProjectRow } from "@/components/projects/ProjectCard";
import { StatusBadge, ProjectStatus } from "@/components/projects/StatusBadge";
import { ProjectForm } from "./ProjectForm";
import { toast } from "sonner";

const AdminDashboard = () => {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<ProjectRow | null>(null);
  const [creating, setCreating] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("moe_projects")
        .select("id,name,description,cover_image,start_date,end_date,status,visibility")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as ProjectRow[];
    },
  });

  const onDelete = async (p: ProjectRow) => {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("moe_projects").delete().eq("id", p.id);
    if (error) return toast.error(error.message);
    toast.success("Project deleted");
    qc.invalidateQueries({ queryKey: ["admin-projects"] });
    qc.invalidateQueries({ queryKey: ["projects-list"] });
  };

  if (creating || editing) {
    return (
      <Layout>
        <section className="container py-12 max-w-4xl">
          <ProjectForm
            project={editing}
            onDone={() => {
              setCreating(false); setEditing(null);
              qc.invalidateQueries({ queryKey: ["admin-projects"] });
              qc.invalidateQueries({ queryKey: ["projects-list"] });
            }}
            onCancel={() => { setCreating(false); setEditing(null); }}
          />
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container py-12 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl text-bone">Admin · Projects</h1>
            <p className="text-muted-foreground mt-1">Create, edit and manage your portfolio.</p>
          </div>
          <Button onClick={() => setCreating(true)} className="gradient-gold text-ink font-semibold"><Plus size={16} className="mr-2" /> New project</Button>
        </div>

        {isLoading ? (
          <div className="text-muted-foreground py-10">Loading…</div>
        ) : !data?.length ? (
          <div className="text-center text-muted-foreground py-20 border border-dashed border-border rounded-xl">No projects yet. Create your first one.</div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-card text-bone/70 text-xs uppercase tracking-wider">
                <tr>
                  <th className="text-left p-4">Project</th>
                  <th className="text-left p-4 hidden md:table-cell">Status</th>
                  <th className="text-left p-4 hidden lg:table-cell">Visibility</th>
                  <th className="text-right p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-card/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {p.cover_image ? <img src={p.cover_image} alt="" className="h-10 w-14 rounded object-cover" /> : <div className="h-10 w-14 rounded bg-secondary" />}
                        <div className="font-medium text-bone">{p.name}</div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell"><StatusBadge status={p.status as ProjectStatus} /></td>
                    <td className="p-4 hidden lg:table-cell capitalize text-muted-foreground">{p.visibility}</td>
                    <td className="p-4 text-right">
                      <div className="inline-flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => setEditing(p)}><Pencil size={14} /></Button>
                        <Button size="sm" variant="outline" onClick={() => onDelete(p)} className="text-red-400 hover:text-red-300"><Trash2 size={14} /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default AdminDashboard;