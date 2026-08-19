import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const signInSchema = z.object({ email: z.string().email(), password: z.string().min(6) }).required();
const signUpSchema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().email(), password: z.string().min(6).max(72) }).required();

const Auth = () => {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = signInSchema.safeParse({ email: fd.get("email"), password: fd.get("password") });
    if (!parsed.success) return toast.error("Invalid email or password");
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email: parsed.data.email, password: parsed.data.password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
    nav(roles?.some((row) => row.role === "admin") ? "/admin" : "/projects");
  };

  const onSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = signUpSchema.safeParse({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: { emailRedirectTo: `${window.location.origin}/projects`, data: { display_name: parsed.data.name } },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Account created");
    nav("/projects");
  };

  return (
    <Layout>
      <section className="container py-20 md:py-28 max-w-md">
        <h1 className="font-display text-4xl text-bone mb-2 text-center">Account</h1>
        <p className="text-muted-foreground text-center mb-8">Sign in to access restricted projects</p>
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="signin">Sign in</TabsTrigger>
            <TabsTrigger value="signup">Register</TabsTrigger>
          </TabsList>
          <TabsContent value="signin">
            <form onSubmit={onSignIn} className="space-y-4 mt-6 p-6 rounded-xl border border-border bg-card">
              <div><Label htmlFor="si-email">Email</Label><Input id="si-email" name="email" type="email" required /></div>
              <div><Label htmlFor="si-pw">Password</Label><Input id="si-pw" name="password" type="password" required minLength={6} /></div>
              <Button type="submit" disabled={loading} className="w-full gradient-gold text-ink font-semibold">{loading ? "..." : "Sign in"}</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={onSignUp} className="space-y-4 mt-6 p-6 rounded-xl border border-border bg-card">
              <div><Label htmlFor="su-name">Name</Label><Input id="su-name" name="name" required maxLength={80} /></div>
              <div><Label htmlFor="su-email">Email</Label><Input id="su-email" name="email" type="email" required /></div>
              <div><Label htmlFor="su-pw">Password</Label><Input id="su-pw" name="password" type="password" required minLength={6} maxLength={72} /></div>
              <Button type="submit" disabled={loading} className="w-full gradient-gold text-ink font-semibold">{loading ? "..." : "Create account"}</Button>
            </form>
          </TabsContent>
        </Tabs>
        <p className="text-xs text-muted-foreground text-center mt-6"><Link to="/projects" className="hover:text-gold">← Back to projects</Link></p>
      </section>
    </Layout>
  );
};

export default Auth;