import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Lock, Loader2 } from "lucide-react";
import { MoeLayout } from "./MoeLayout";
import { supabase } from "@/integrations/supabase/client";
import { useMoeAuth } from "@/hooks/useMoeAuth";
import { Button } from "@/components/ui/button";

type Project = { id: string; name: string; description: string | null; visibility: "public" | "restricted" };
type Img = { id: string; image_url: string; sort_order: number };

const MoeProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useMoeAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [images, setImages] = useState<Img[]>([]);
  const [loading, setLoading] = useState(true);
  const [idx, setIdx] = useState(0);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id || authLoading) return;
    (async () => {
      setLoading(true);
      const { data: p } = await supabase
        .from("moe_projects")
        .select("id,name,description,visibility")
        .eq("id", id)
        .maybeSingle();
      if (!p) { setNotFound(true); setLoading(false); return; }
      setProject(p as Project);
      const { data: imgs } = await supabase
        .from("moe_project_images")
        .select("id,image_url,sort_order")
        .eq("project_id", id)
        .order("sort_order", { ascending: true });
      setImages((imgs as Img[]) ?? []);
      setLoading(false);
    })();
  }, [id, authLoading]);

  // Auto-advance slideshow
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);

  if (authLoading || loading) {
    return (
      <MoeLayout>
        <div className="container py-24 flex justify-center text-[hsl(215_16%_47%)]">
          <Loader2 className="animate-spin" />
        </div>
      </MoeLayout>
    );
  }

  if (notFound) {
    return (
      <MoeLayout>
        <div className="container py-24 text-center">
          <h2 className="text-2xl font-semibold">Project not found</h2>
          <Button asChild className="mt-4"><Link to="/moe">Back to projects</Link></Button>
        </div>
      </MoeLayout>
    );
  }

  if (project!.visibility === "restricted" && !user) {
    return (
      <MoeLayout>
        <div className="container py-20 max-w-md text-center">
          <Lock className="mx-auto text-[hsl(38_92%_50%)] mb-4" size={36} />
          <h2 className="text-2xl font-semibold">Restricted Project</h2>
          <p className="text-[hsl(215_16%_47%)] mt-2">Sign in or create an account to view this project.</p>
          <div className="flex gap-2 justify-center mt-6">
            <Button onClick={() => navigate(`/moe/auth?redirect=/moe/projects/${project!.id}`)} className="bg-[hsl(217_91%_50%)] hover:bg-[hsl(217_91%_45%)] text-white">Sign in / Register</Button>
            <Button asChild variant="outline"><Link to="/moe">Back</Link></Button>
          </div>
        </div>
      </MoeLayout>
    );
  }

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <MoeLayout>
      <div className="container py-8">
        <Link to="/moe" className="inline-flex items-center gap-1 text-sm text-[hsl(215_16%_40%)] hover:text-[hsl(217_91%_50%)] mb-4">
          <ArrowLeft size={16} /> All projects
        </Link>
        <h1 className="text-2xl md:text-4xl font-bold">{project!.name}</h1>
        {project!.description && <p className="text-[hsl(215_16%_47%)] mt-2 max-w-3xl">{project!.description}</p>}

        <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden bg-[hsl(210_40%_96%)] shadow-lg">
          {images.length === 0 ? (
            <div className="w-full h-full flex items-center justify-center text-[hsl(215_16%_47%)]">No images yet</div>
          ) : (
            <>
              {images.map((im, i) => (
                <img
                  key={im.id}
                  src={im.image_url}
                  alt={`${project!.name} ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              {images.length > 1 && (
                <>
                  <button onClick={prev} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/85 hover:bg-white text-[hsl(222_47%_11%)] flex items-center justify-center shadow">
                    <ChevronLeft />
                  </button>
                  <button onClick={next} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/85 hover:bg-white text-[hsl(222_47%_11%)] flex items-center justify-center shadow">
                    <ChevronRight />
                  </button>
                  <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
                    {images.map((_, i) => (
                      <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-white" : "w-1.5 bg-white/60"}`} />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {images.map((im, i) => (
              <button key={im.id} onClick={() => setIdx(i)} className={`flex-shrink-0 h-16 w-24 rounded-md overflow-hidden border-2 transition ${i === idx ? "border-[hsl(217_91%_50%)]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={im.image_url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </MoeLayout>
  );
};

export default MoeProjectDetail;