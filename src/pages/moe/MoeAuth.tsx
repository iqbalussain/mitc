import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { MoeLayout } from "./MoeLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const signInSchema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Password must be at least 6 characters").max(72),
});
const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(1, "Name is required").max(100),
});

const MoeAuth = () => {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "/moe";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const parsed = signUpSchema.safeParse({ name, email, password });
        if (!parsed.success) { toast({ title: "Invalid input", description: parsed.error.errors[0].message, variant: "destructive" }); return; }
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: { emailRedirectTo: `${window.location.origin}/moe`, data: { display_name: parsed.data.name } },
        });
        if (error) throw error;
        toast({ title: "Account created", description: "Check your email to confirm, then sign in." });
        setMode("signin");
      } else {
        const parsed = signInSchema.safeParse({ email, password });
        if (!parsed.success) { toast({ title: "Invalid input", description: parsed.error.errors[0].message, variant: "destructive" }); return; }
        const { error } = await supabase.auth.signInWithPassword({ email: parsed.data.email, password: parsed.data.password });
        if (error) throw error;
        toast({ title: "Welcome back" });
        navigate(redirect);
      }
    } catch (err: any) {
      toast({ title: "Authentication error", description: err.message ?? "Try again", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <MoeLayout>
      <div className="container py-12 md:py-20 flex justify-center">
        <div className="w-full max-w-md bg-white rounded-2xl border border-[hsl(214_32%_91%)] shadow-sm p-6 md:p-8">
          <h1 className="text-2xl font-bold text-center">{mode === "signin" ? "Sign in" : "Create account"}</h1>
          <p className="text-sm text-[hsl(215_16%_47%)] text-center mt-1">Access restricted school projects</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} className="mt-1" />
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} maxLength={72} className="mt-1" />
            </div>
            <Button type="submit" disabled={busy} className="w-full bg-[hsl(217_91%_50%)] hover:bg-[hsl(217_91%_45%)] text-white">
              {busy ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <div className="mt-4 text-center text-sm text-[hsl(215_16%_47%)]">
            {mode === "signin" ? (
              <>No account? <button className="text-[hsl(217_91%_50%)] font-medium" onClick={() => setMode("signup")}>Register</button></>
            ) : (
              <>Already registered? <button className="text-[hsl(217_91%_50%)] font-medium" onClick={() => setMode("signin")}>Sign in</button></>
            )}
          </div>
          <div className="mt-6 text-center">
            <Link to="/moe" className="text-xs text-[hsl(215_16%_47%)] hover:underline">← Back to projects</Link>
          </div>
        </div>
      </div>
    </MoeLayout>
  );
};

export default MoeAuth;