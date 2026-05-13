
DO $$ BEGIN
  CREATE TYPE public.project_status AS ENUM ('not_started','in_progress','completed','on_hold');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.moe_projects
  ADD COLUMN IF NOT EXISTS start_date date,
  ADD COLUMN IF NOT EXISTS end_date date,
  ADD COLUMN IF NOT EXISTS status public.project_status NOT NULL DEFAULT 'not_started';

-- Storage policies for project-images bucket
CREATE POLICY "Public can view project images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'project-images');

CREATE POLICY "Admins can upload project images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND public.has_role(auth.uid(),'admin'));

CREATE POLICY "Admins can update project images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'project-images' AND public.has_role(auth.uid(),'admin'));

CREATE POLICY "Admins can delete project images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'project-images' AND public.has_role(auth.uid(),'admin'));
