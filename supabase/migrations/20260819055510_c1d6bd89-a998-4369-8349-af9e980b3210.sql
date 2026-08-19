CREATE SCHEMA IF NOT EXISTS app_private;
REVOKE ALL ON SCHEMA app_private FROM PUBLIC;
GRANT USAGE ON SCHEMA app_private TO authenticated;
GRANT USAGE ON SCHEMA app_private TO service_role;

CREATE OR REPLACE FUNCTION app_private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

REVOKE ALL ON FUNCTION app_private.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app_private.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION app_private.has_role(uuid, public.app_role) TO service_role;

ALTER POLICY "Admins can manage roles" ON public.user_roles
  USING (app_private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (app_private.has_role(auth.uid(), 'admin'::public.app_role));

ALTER POLICY "Admins can insert projects" ON public.moe_projects
  WITH CHECK (app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins can update projects" ON public.moe_projects
  USING (app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins can delete projects" ON public.moe_projects
  USING (app_private.has_role(auth.uid(), 'admin'::public.app_role));

ALTER POLICY "Admins can manage project images" ON public.moe_project_images
  USING (app_private.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (app_private.has_role(auth.uid(), 'admin'::public.app_role));

ALTER POLICY "Admins can upload project images" ON storage.objects
  WITH CHECK (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins can update project images" ON storage.objects
  USING (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins can delete project images" ON storage.objects
  USING (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));

ALTER POLICY "Admins upload project images" ON storage.objects
  WITH CHECK (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins update project images" ON storage.objects
  USING (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));
ALTER POLICY "Admins delete project images" ON storage.objects
  USING (bucket_id = 'project-images' AND app_private.has_role(auth.uid(), 'admin'::public.app_role));

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM service_role;
DROP FUNCTION public.has_role(uuid, public.app_role);