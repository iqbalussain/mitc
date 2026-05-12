import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Plus, Trash2, Upload, Lock, Globe, Image as ImageIcon, Save, X } from "lucide-react";
import { MoeLayout } from "./MoeLayout";
import { supabase } from "@/integrations/supabase/client";
import { useMoeAuth } from "@/hooks/useMoeAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

type Project = { id: string; name: string; description: string | null; visibility: "public" | "restricted"; cover_image: string | null };
type Img = { id: string; image_url: string; sort_order: number };

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const MoeAdmin = () => {
  const { user, isAdmin, loading } = useMoeAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [images, setImages] = useState<Img[]>([]);
  const [newName, setNewName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/moe/auth?redirect=/moe/admin");
  }, [loading, user, navigate]);

  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  async function load() {
    const { data } = await supabase.from("moe_projects").select("*").order("created_at", { ascending: false });
    setProjects((data as Project[]) ?? []);
  }

  async function loadImages(pid: string) {
    const { data } = await supabase.from("moe_project_images").select("*").eq("project_id", pid).order("sort_order");
    setImages((data as Img[]) ?? []);
  }

  async function createProject() {
    if (!newName.trim()) return;
    setBusy(true);
    const { data, error } = await supabase.from("moe_projects").insert({ name: newName.trim(), visibility: "public", created_by: user!.id }).select().single();
    setBusy(false);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setNewName("");
    await load();
    openEdit(data as Project);
  }

  async function openEdit(p: Project) {
    setEditing(p);
    await loadImages(p.id);
  }

  async function saveProject() {
    if (!editing) return;
    setBusy(true);
    const { error } = await supabase.from("moe_projects").update({
      name: editing.name, description: editing.description, visibility: editing.visibility, cover_image: editing.cover_image,
    }).eq("id", editing.id);
    setBusy(false);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Saved" });
    await load();
  }

  async function deleteProject(id: string) {
    if (!confirm("Delete this project and all its images?")) return;
    const { error } = await supabase.from("moe_projects").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    if (editing?.id === id) setEditing(null);
    await load();
  }

  async function uploadImages(files: FileList) {
    if (!editing) return;
    setBusy(true);
    try {
      for (const file of Array.from(files)) {
        if (!ALLOWED.includes(file.type)) { toast({ title: "Skipped", description: `${file.name}: not an image`, variant: "destructive" }); continue; }
        if (file.size > 10 * 1024 * 1024) { toast({ title: "Skipped", description: `${file.name}: max 10MB`, variant: "destructive" }); continue; }
        const ext = file.name.split(".").pop();
        const path = `${editing.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: upErr } = await supabase.storage.from("project-images").upload(path, file, { contentType: file.type });
        if (upErr) { toast({ title: "Upload error", description: upErr.message, variant: "destructive" }); continue; }
        const { data: pub } = supabase.storage.from("project-images").getPublicUrl(path);
        const sort = images.length;
        const { data: row, error: insErr } = await supabase.from("moe_project_images").insert({ project_id: editing.id, image_url: pub.publicUrl, sort_order: sort }).select().single();
        if (insErr) { toast({ title: "DB error", description: insErr.message, variant: "destructive" }); continue; }
        setImages((x) => [...x, row as Img]);
        if (!editing.cover_image) {
          await supabase.from("moe_projects").update({ cover_image: pub.publicUrl }).eq("id", editing.id);
          setEditing({ ...editing, cover_image: pub.publicUrl });
        }
      }
      await load();
    } finally { setBusy(false); }
  }

  async function deleteImage(im: Img) {
    const { error } = await supabase.from("moe_project_images").delete().eq("id", im.id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setImages((x) => x.filter((y) => y.id !== im.id));
  }

  if (loading) return <MoeLayout><div className="container py-20 flex justify-center"><Loader2 className="animate-spin" /></div></MoeLayout>;
  if (!user) return null;
  if (!isAdmin) {
    return (
      <MoeLayout>
        <div className="container py-20 max-w-md text-center">
          <Lock className="mx-auto text-[hsl(38_92%_50%)] mb-4" size={36} />
          <h2 className="text-2xl font-semibold">Admin access only</h2>
          <p className="text-[hsl(215_16%_47%)] mt-2 text-sm">Your account does not have admin privileges. Contact a site administrator to be granted access.</p>
          <Button asChild className="mt-6"><Link to="/moe">Back to projects</Link></Button>
        </div>
      </MoeLayout>
    );
  }

  return (
    <MoeLayout>
      <div className="container py-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-[hsl(215_16%_47%)]">Manage school projects, images, and visibility.</p>

        <div className="mt-6 grid lg:grid-cols-[360px_1fr] gap-6">
          <aside className="bg-white rounded-xl border border-[hsl(214_32%_91%)] p-4 h-fit">
            <div className="flex gap-2">
              <Input placeholder="New project name" value={newName} onChange={(e) => setNewName(e.target.value)} maxLength={120} />
              <Button onClick={createProject} disabled={busy || !newName.trim()} className="bg-[hsl(217_91%_50%)] hover:bg-[hsl(217_91%_45%)] text-white"><Plus size={16} /></Button>
            </div>
            <div className="mt-4 space-y-2 max-h-[60vh] overflow-y-auto">
              {projects.length === 0 && <p className="text-sm text-[hsl(215_16%_47%)] text-center py-6">No projects yet</p>}
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => openEdit(p)}
                  className={`w-full text-left p-3 rounded-lg border flex items-center gap-3 transition ${editing?.id === p.id ? "border-[hsl(217_91%_50%)] bg-[hsl(217_91%_97%)]" : "border-[hsl(214_32%_91%)] hover:bg-[hsl(210_40%_98%)]"}`}
                >
                  <div className="h-10 w-10 rounded-md bg-[hsl(210_40%_96%)] overflow-hidden flex-shrink-0">
                    {p.cover_image ? <img src={p.cover_image} alt="" className="w-full h-full object-cover" /> : <ImageIcon className="m-auto mt-2 text-[hsl(215_16%_60%)]" size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{p.name}</div>
                    <div className="text-[11px] text-[hsl(215_16%_47%)] flex items-center gap-1">
                      {p.visibility === "public" ? <><Globe size={10} /> Public</> : <><Lock size={10} /> Restricted</>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <section className="bg-white rounded-xl border border-[hsl(214_32%_91%)] p-5">
            {!editing ? (
              <div className="text-center py-20 text-[hsl(215_16%_47%)]">Select or create a project to manage</div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <Label htmlFor="pname">Project name</Label>
                    <Input id="pname" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="mt-1" />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setEditing(null)} aria-label="Close"><X size={18} /></Button>
                </div>
                <div>
                  <Label htmlFor="pdesc">Description</Label>
                  <Textarea id="pdesc" value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="mt-1" />
                </div>
                <div>
                  <Label>Visibility</Label>
                  <div className="mt-2 flex gap-2">
                    {(["public", "restricted"] as const).map((v) => (
                      <button key={v} onClick={() => setEditing({ ...editing, visibility: v })}
                        className={`flex-1 px-4 py-2.5 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition ${editing.visibility === v ? "border-[hsl(217_91%_50%)] bg-[hsl(217_91%_97%)] text-[hsl(217_91%_40%)]" : "border-[hsl(214_32%_91%)] text-[hsl(215_16%_47%)]"}`}>
                        {v === "public" ? <Globe size={14} /> : <Lock size={14} />}
                        {v === "public" ? "Public" : "Restricted (login required)"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveProject} disabled={busy} className="bg-[hsl(217_91%_50%)] hover:bg-[hsl(217_91%_45%)] text-white"><Save size={14} className="mr-1" /> Save changes</Button>
                  <Button onClick={() => deleteProject(editing.id)} variant="destructive"><Trash2 size={14} className="mr-1" /> Delete project</Button>
                </div>

                <div className="border-t pt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Images ({images.length})</h3>
                    <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files && uploadImages(e.target.files)} />
                    <Button onClick={() => fileRef.current?.click()} disabled={busy} variant="outline"><Upload size={14} className="mr-1" /> Upload images</Button>
                  </div>
                  {images.length === 0 ? (
                    <p className="text-sm text-[hsl(215_16%_47%)] text-center py-8">No images yet</p>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {images.map((im) => (
                        <div key={im.id} className="relative group aspect-[4/3] rounded-lg overflow-hidden border border-[hsl(214_32%_91%)]">
                          <img src={im.image_url} alt="" className="w-full h-full object-cover" />
                          <button onClick={() => deleteImage(im)} className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </MoeLayout>
  );
};

export default MoeAdmin;