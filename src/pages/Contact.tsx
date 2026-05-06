import { useState } from "react";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast({ title: "Please complete all fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Message received", description: "Our team will reach out within 24 hours." });
      setForm({ name: "", phone: "", message: "" });
    }, 700);
  };

  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's build something together"
            subtitle="Tell us about your project, your timeline, or your manpower needs — we typically respond within 24 hours."
          />
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-3">
            <form onSubmit={submit} className="p-8 rounded-xl border border-border bg-card space-y-5">
              <div>
                <Label htmlFor="name" className="text-bone">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 bg-secondary border-border" placeholder="Your full name" />
              </div>
              <div>
                <Label htmlFor="phone" className="text-bone">Phone</Label>
                <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 bg-secondary border-border" placeholder="+968 ..." />
              </div>
              <div>
                <Label htmlFor="msg" className="text-bone">Message</Label>
                <Textarea id="msg" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-2 bg-secondary border-border" placeholder="Tell us about your project or manpower requirements..." />
              </div>
              <Button type="submit" disabled={loading} size="lg" className="gradient-gold text-ink font-semibold w-full sm:w-auto">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={120}>
            <div className="space-y-4">
              <a href="tel:+96897260309" className="block p-6 rounded-xl border border-gold/40 bg-card hover:bg-gold/5 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg gradient-gold flex items-center justify-center text-ink"><Phone /></div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Call us</div>
                    <div className="font-display text-2xl text-bone group-hover:text-gold transition-colors">+968 97260309</div>
                  </div>
                </div>
              </a>
              <a href="https://wa.me/96897260309" target="_blank" rel="noopener" className="block p-6 rounded-xl border border-border bg-card hover:border-gold/60 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#25D366] flex items-center justify-center text-white"><MessageCircle /></div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</div>
                    <div className="font-display text-xl text-bone">Quick chat</div>
                  </div>
                </div>
              </a>
              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold mt-1" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Office</div>
                    <div className="text-bone">Sultanate of Oman</div>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="flex items-start gap-4">
                  <Mail className="text-gold mt-1" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                    <a href="mailto:info@mitcspc.com" className="text-bone hover:text-gold">info@mitcspc.com</a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map placeholder */}
        <Reveal>
          <div className="mt-12 relative rounded-2xl overflow-hidden border border-border h-72 bg-card">
            <div className="absolute inset-0 blueprint-bg opacity-50" />
            <svg viewBox="0 0 800 300" className="absolute inset-0 w-full h-full">
              <path d="M0 200 Q 200 140 400 180 T 800 160" stroke="hsl(41 55% 54% / 0.5)" strokeWidth="2" fill="none" />
              <path d="M0 220 Q 200 260 400 230 T 800 250" stroke="hsl(41 55% 54% / 0.3)" strokeWidth="2" fill="none" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="relative">
                  <div className="h-12 w-12 rounded-full gradient-gold flex items-center justify-center text-ink animate-pulse-gold">
                    <MapPin />
                  </div>
                </div>
                <div className="text-bone font-display text-xl">Sultanate of Oman</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Operating nationwide</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
};

export default Contact;
