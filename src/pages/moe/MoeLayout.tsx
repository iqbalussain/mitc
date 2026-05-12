import { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useMoeAuth, moeSignOut } from "@/hooks/useMoeAuth";
import { Button } from "@/components/ui/button";

export const MoeLayout = ({ children }: { children: ReactNode }) => {
  const { user, isAdmin } = useMoeAuth();
  const navigate = useNavigate();

  return (
    <div dir="ltr" className="min-h-screen flex flex-col bg-[hsl(210_40%_98%)] text-[hsl(222_47%_11%)]">
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-[hsl(214_32%_91%)]">
        <div className="container flex items-center justify-between h-16">
          <Link to="/moe" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[hsl(217_91%_60%)] to-[hsl(199_89%_48%)] flex items-center justify-center text-white">
              <GraduationCap size={22} />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-[15px]">MOE School Project</div>
              <div className="text-[11px] text-[hsl(215_16%_47%)]">Aotab · Sohar</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/moe" end className={({ isActive }) => isActive ? "text-[hsl(217_91%_50%)] font-medium" : "text-[hsl(215_16%_40%)] hover:text-[hsl(217_91%_50%)]"}>Projects</NavLink>
            {isAdmin && (
              <NavLink to="/moe/admin" className={({ isActive }) => isActive ? "text-[hsl(217_91%_50%)] font-medium" : "text-[hsl(215_16%_40%)] hover:text-[hsl(217_91%_50%)]"}>Admin</NavLink>
            )}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[hsl(215_16%_40%)] px-2.5 py-1 rounded-full bg-[hsl(210_40%_96%)] border border-[hsl(214_32%_91%)]">
                  {isAdmin ? <ShieldCheck size={12} className="text-[hsl(217_91%_50%)]" /> : <UserRound size={12} />}
                  {user.email}
                </span>
                <Button variant="ghost" size="sm" onClick={async () => { await moeSignOut(); navigate("/moe"); }}>
                  <LogOut size={14} className="mr-1" /> Sign out
                </Button>
              </>
            ) : (
              <Button asChild size="sm" className="bg-[hsl(217_91%_50%)] hover:bg-[hsl(217_91%_45%)] text-white">
                <Link to="/moe/auth">Sign in</Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[hsl(214_32%_91%)] bg-white">
        <div className="container py-6 text-center text-xs text-[hsl(215_16%_47%)]">
          © {new Date().getFullYear()} MOE School Project — Aotab Sohar
        </div>
      </footer>
    </div>
  );
};