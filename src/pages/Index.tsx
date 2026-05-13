import { Link } from "react-router-dom";
import { Phone, ArrowRight, Building2, HardHat, Truck, Wrench, ShieldCheck, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { CraneHero } from "@/components/site/CraneHero";
import { Counter } from "@/components/site/Counter";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { useQuery } from "@tanstack/react-query";
import { ProjectCard, ProjectRow } from "@/components/projects/ProjectCard";
import { services } from "@/data/services";
import { supabase } from "@/integrations/supabase/client";

const stats = [
  { end: 10, suffix: "+", label: "Years of Experience" },
  { end: 500, suffix: "+", label: "Skilled Workforce" },
  { end: 102, suffix: "+", label: "Projects Delivered" },
  { end: 4, suffix: "", label: "Service Lines" },
];

const Index = () => {
  const { data: previewProjects } = useQuery({
    queryKey: ["projects-preview"],
    queryFn: async () => {
      const { data } = await supabase
        .from("moe_projects")
        .select("id,name,description,cover_image,start_date,end_date,status,visibility")
        .order("created_at", { ascending: false })
        .limit(6);
      return (data ?? []) as ProjectRow[];
    },
  });
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        <div className="container relative grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs uppercase tracking-[0.2em] mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" /> Sultanate of Oman
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-bone">
              Building Strength.<br />
              Delivering <span className="text-gradient-gold">Workforce</span>.<br />
              Creating Trust.
            </h1>
            <p className="text-muted-foreground mt-6 text-lg max-w-xl">
              Modern Investment and Trading Company SPC delivers world-class construction and manpower supply across Oman — backed by a decade of expertise and 500+ skilled professionals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="gradient-gold text-ink hover:opacity-90 font-semibold">
                <a href="tel:+96897260309"><Phone className="mr-2" size={18} /> Call Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-gold/40 text-bone hover:bg-gold/10 hover:text-gold">
                <Link to="/contact">Get a Quote <ArrowRight className="ml-2" size={18} /></Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold" /> Licensed</div>
              <div className="flex items-center gap-2"><Award size={16} className="text-gold" /> ISO standards</div>
              <div className="flex items-center gap-2"><Users size={16} className="text-gold" /> 500+ workforce</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-gold/10 blur-3xl rounded-full" />
            <div className="relative">
              <CraneHero />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-card/40">
        <div className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="text-center md:text-left">
                <div className="font-display text-5xl md:text-6xl text-gradient-gold">
                  <Counter end={s.end} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container py-20 md:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Comprehensive construction & manpower solutions"
            subtitle="From skilled crews to full-scale builds and equipment, we deliver the workforce and capability your projects demand."
          />
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 80}>
                <div className="group h-full p-6 rounded-xl border border-border bg-card hover:border-gold/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
                  <div className="h-12 w-12 rounded-lg gradient-gold flex items-center justify-center text-ink mb-5 group-hover:scale-110 transition-transform">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-xl text-bone tracking-wide mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <Link to="/services" className="inline-flex items-center gap-1 mt-4 text-gold text-sm hover:gap-2 transition-all">
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="container py-20 md:py-28 border-t border-border">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading eyebrow="Featured work" title="Projects that define our standard" />
            <Button asChild variant="outline" className="border-gold/40 text-bone hover:bg-gold/10 hover:text-gold w-fit">
              <Link to="/projects">View all projects <ArrowRight size={16} className="ml-2" /></Link>
            </Button>
          </div>
        </Reveal>
        {previewProjects && previewProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-12 border border-dashed border-border rounded-xl">
            Projects will appear here once added.
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-gold/30 p-10 md:p-14 bg-card">
            <div className="absolute inset-0 blueprint-bg opacity-30" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-3xl md:text-5xl text-bone leading-tight">
                  Ready to build with a partner you can trust?
                </h3>
                <p className="text-muted-foreground mt-4">Talk to Mr. Mohammad Rahmat and our team about your project — quotes typically within 24 hours.</p>
              </div>
              <div className="flex flex-col sm:flex-row md:justify-end gap-4">
                <Button asChild size="lg" className="gradient-gold text-ink font-semibold">
                  <a href="tel:+96897260309"><Phone size={18} className="mr-2" /> +968 97260309</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-gold/40 text-bone hover:bg-gold/10 hover:text-gold">
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
};

export default Index;
