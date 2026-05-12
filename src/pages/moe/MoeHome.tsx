import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Lock, Image as ImageIcon } from "lucide-react";
import { MoeLayout } from "./MoeLayout";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";

type Project = {
  id: string;
  name: string;
  description: string | null;
  visibility: "public" | "restricted";
  cover_image: string | null;
};

const MoeHome = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("moe_projects")
        .select("id,name,description,visibility,cover_image")
        .order("created_at", { ascending: false });
      setProjects((data as Project[]) ?? []);
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(
    () => projects.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())),
    [projects, q]
  );

  return (
    <MoeLayout>
      <section className="bg-gradient-to-br from-[hsl(217_91%_60%)] to-[hsl(199_89%_48%)] text-white">
        <div className="container py-14 md:py-20">
          <div className="max-w-2xl">
            <div className="inline-block text-[11px] uppercase tracking-widest bg-white/15 px-3 py-1 rounded-full mb-4">Ministry of Education</div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">School Project Showcase</h1>
            <p className="mt-3 text-white/85 text-base md:text-lg">Aotab School, Sohar — featured and active student projects.</p>
            <div className="mt-6 relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(215_16%_40%)]" size={18} />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search projects by name..."
                className="pl-10 bg-white text-[hsl(222_47%_11%)] border-0 h-11"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 md:py-14">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl bg-[hsl(210_40%_96%)] animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-[hsl(215_16%_47%)]">
            <ImageIcon className="mx-auto mb-3" />
            {projects.length === 0 ? "No projects yet. Check back soon." : "No projects match your search."}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Link
                key={p.id}
                to={`/moe/projects/${p.id}`}
                className="group bg-white rounded-xl overflow-hidden border border-[hsl(214_32%_91%)] hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="aspect-[4/3] bg-[hsl(210_40%_96%)] overflow-hidden relative">
                  {p.cover_image ? (
                    <img src={p.cover_image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[hsl(215_16%_60%)]">
                      <ImageIcon size={36} />
                    </div>
                  )}
                  {p.visibility === "restricted" && (
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide bg-[hsl(38_92%_50%)] text-white px-2 py-1 rounded-full">
                      <Lock size={10} /> Restricted
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[hsl(222_47%_11%)] group-hover:text-[hsl(217_91%_50%)] transition-colors">{p.name}</h3>
                  {p.description && <p className="text-sm text-[hsl(215_16%_47%)] mt-1 line-clamp-2">{p.description}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </MoeLayout>
  );
};

export default MoeHome;