import { useEffect, useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { ProjectRow } from "@/components/projects/ProjectCard";
import { toast } from "sonner";

type ImgRow = { id: string; image_url: string; sort_order: number };

export const ProjectForm = ({ project, onDone, onCancel }: { project: ProjectRow | null; onDone: () => void; onCancel: () => void }) => {
  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [coverImage, setCoverImage] = useState<string | null>(project?.cover_image ?? null);
  const [startDate, setStartDate] = useState(project?.start_date ?? "");
  const [endDate, setEndDate] = useState(project?.end_date ?? "");
  const [status, setStatus] = useState<string>(project?.status ?? "not_started");
  const [visibility, setVisibility] = useState<string>(project?.visibility ?? "public");
  const [images, setImages] = useState<ImgRow[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!project?.id) return;
    supabase.from("moe_project_images").select("id,image_url,sort_order").eq("project_id", project.id).order("sort_order").then(({ data }) => {
      if (data) setImages(data as ImgRow[]);
    });
  }, [project?.id]);

  const uploadFile = async (file: File, folder: string) => {
    const ext = file.name.split(".").pop();
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("project-images").upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) throw error;
    return supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
  };

  const onCoverChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { setCoverImage(await uploadFile(file, "covers")); toast.success("Cover uploaded"); }
    catch (err: any) { toast.error(err.message); }
  };

  const onGalleryChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    if (!project?.id) { toast.error("Save the project first to add gallery images"); return; }
    try {
      const next: ImgRow[] = [];
      for (let i = 0; i < files.length; i++) {
        const url = await uploadFile(files[i], project.id);
        const { data, error } = await supabase.from("moe_project_images").insert({ project_id: project.id, image_url: url, sort_order: images.length + i }).select().single();
        if (error) throw error;
        next.push(data as ImgRow);
      }
      setImages((cur) => [...cur, ...next]);
      toast.success(`${files.length} image(s) added`);
    } catch (err: any) { toast.error(err.message); }
    e.target.value = "";
  };

  const removeImage = async (img: ImgRow) => {
    const { error } = await supabase.from("moe_project_images").delete().eq("id", img.id);
    if (error) return toast.error(error.message);
    setImages((cur) => cur.filter((x) => x.id !== img.id));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    setSaving(true);
    const payload = {
      name: name.trim(),
      description: description.trim() || null,
      cover_image: coverImage,
      start_date: startDate || null,
      end_date: endDate || null,
      status: status as any,
      visibility: visibility as any,
    };
    const res = project?.id
      ? await supabase.from("moe_projects").update(payload).eq("id", project.id)
      : await supabase.from("moe_projects").insert(payload);
    setSaving(false);
    if (res.error) return toast.error(res.error.message);
    toast.success(project?.id ? "Project updated" : "Project created");
    onDone();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h1 className="font-display text-3xl text-bone">{project ? "Edit project" : "New project"}</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="md:col-span-2"><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} /></div>
        <div className="md:col-span-2"><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} /></div>
        <div><Label>Start date</Label><Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></div>
        <div><Label>Expected end date</Label><Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></div>
        <div>
          <Label>Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="not_started">Not Started</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Visibility</Label>
          <Select value={visibility} onValueChange={setVisibility}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="public">Public</SelectItem>
              <SelectItem value="restricted">Restricted</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Cover image</Label>
        <div className="flex items-center gap-4 mt-2">
          {coverImage ? <img src={coverImage} alt="cover" className="h-24 w-32 rounded object-cover border border-border" /> : <div className="h-24 w-32 rounded bg-secondary border border-border grid place-items-center text-muted-foreground"><ImageIcon size={20} /></div>}
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-border rounded-md hover:border-gold text-sm">
            <Upload size={14} /> Upload cover
            <input type="file" accept="image/*" className="hidden" onChange={onCoverChange} />
          </label>
        </div>
      </div>

      <div>
        <Label>Gallery images</Label>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-2">
          {images.map((img) => (
            <div key={img.id} className="relative group aspect-square rounded overflow-hidden border border-border">
              <img src={img.image_url} alt="" className="w-full h-full object-cover" />
              <button type="button" onClick={() => removeImage(img)} className="absolute top-1 right-1 h-6 w-6 grid place-items-center rounded-full bg-ink/80 text-bone opacity-0 group-hover:opacity-100 hover:bg-red-500"><X size={12} /></button>
            </div>
          ))}
          <label className={`aspect-square rounded border border-dashed ${project?.id ? "border-gold/40 hover:border-gold cursor-pointer text-gold" : "border-border text-muted-foreground cursor-not-allowed"} grid place-items-center text-xs`}>
            <span className="flex flex-col items-center gap-1"><Upload size={16} /> Add</span>
            <input type="file" accept="image/*" multiple className="hidden" disabled={!project?.id} onChange={onGalleryChange} />
          </label>
        </div>
        {!project?.id && <p className="text-xs text-muted-foreground mt-2">Save the project first to add gallery images.</p>}
      </div>

      <div className="flex gap-3 pt-4 border-t border-border">
        <Button type="submit" disabled={saving} className="gradient-gold text-ink font-semibold">{saving ? "Saving…" : project ? "Save changes" : "Create project"}</Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
};