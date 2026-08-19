import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import logoAsset from "@/assets/mitc-logo.png.asset.json";

export const Footer = () => (
  <footer className="border-t border-border bg-card/50 mt-24">
    <div className="container py-14 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2 max-w-md">
        <div className="flex items-center gap-2 mb-4">
          <img src={logoAsset.url} alt="MITC" className="h-12 w-14 rounded bg-bone object-contain p-1" loading="lazy" />
          <div className="font-display text-bone text-lg tracking-wider">MITC <span className="text-gold">SPC</span></div>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Modern Investment and Trading Company SPC — building strength, delivering workforce, and creating trust across Oman through ten years of construction and manpower expertise.
        </p>
      </div>
      <div>
        <h4 className="font-display text-bone tracking-wider mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {[["/about","About"],["/services","Services"],["/projects","Projects"],["/workforce","Workforce"],["/contact","Contact"]].map(([to,l]) => (
            <li key={to}><Link to={to} className="hover:text-gold transition-colors">{l}</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-display text-bone tracking-wider mb-4">Contact</h4>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex items-start gap-2"><Phone size={16} className="text-gold mt-0.5" /><a href="tel:+96897260309" className="hover:text-gold">+968 97260309</a></li>
          <li className="flex items-start gap-2"><Mail size={16} className="text-gold mt-0.5" /><a href="mailto:info@mitcspc.com" className="hover:text-gold">info@mitcspc.com</a></li>
          <li className="flex items-start gap-2"><MapPin size={16} className="text-gold mt-0.5" />Sultanate of Oman</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border">
      <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Modern Investment and Trading Company SPC. All rights reserved.</p>
        <p>Owner: Mr. Mohammad Rahmat</p>
      </div>
    </div>
  </footer>
);
