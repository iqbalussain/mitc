import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, LogOut, Shield, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import logoAsset from "@/assets/mitc-logo.png.asset.json";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/workforce", label: "Workforce" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  const { user, isAdmin, signOut } = useAuth();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"}`}>
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="MITC" className="h-11 w-12 rounded bg-bone object-contain p-1" />
          <div className="leading-tight">
            <div className="font-display text-bone text-lg tracking-wider">MITC <span className="text-gold">SPC</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Construction · Manpower</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm uppercase tracking-wider transition-colors ${isActive ? "text-gold" : "text-bone/80 hover:text-gold"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+96897260309" className="flex items-center gap-2 text-bone hover:text-gold transition-colors text-sm">
            <Phone size={16} className="text-gold" /> +968 97260309
          </a>
          {isAdmin && (
            <Button asChild variant="outline" size="sm" className="border-gold/40 text-bone hover:bg-gold/10 hover:text-gold">
              <Link to="/admin"><Shield size={14} className="mr-1" /> Admin</Link>
            </Button>
          )}
          {user ? (
            <Button onClick={signOut} variant="outline" size="sm" className="border-border text-bone hover:bg-card">
              <LogOut size={14} className="mr-1" /> Sign out
            </Button>
          ) : (
            <Button asChild variant="outline" size="sm" className="border-border text-bone hover:bg-card">
              <Link to="/auth"><LogIn size={14} className="mr-1" /> Sign in</Link>
            </Button>
          )}
          <Button asChild className="gradient-gold text-ink hover:opacity-90 font-semibold">
            <Link to="/contact">Get Quote</Link>
          </Button>
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden text-bone p-2"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`lg:hidden overflow-hidden transition-[max-height] duration-300 bg-background/95 backdrop-blur border-b border-border ${open ? "max-h-[500px]" : "max-h-0"}`}>
        <div className="container py-4 flex flex-col gap-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-base py-2 border-b border-border/40 ${isActive ? "text-gold" : "text-bone"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Button asChild className="gradient-gold text-ink font-semibold mt-2">
            <Link to="/contact">Get Quote</Link>
          </Button>
          {isAdmin && <Link to="/admin" className="text-bone py-2">Admin</Link>}
          {user ? (
            <button onClick={signOut} className="text-bone py-2 text-left">Sign out</button>
          ) : (
            <Link to="/auth" className="text-bone py-2">Sign in / Register</Link>
          )}
        </div>
      </div>
    </header>
  );
};
