import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Counter } from "@/components/site/Counter";
import { Award, Target, Eye, ShieldCheck, Hammer, HardHat } from "lucide-react";

const About = () => (
  <Layout>
    <section className="relative">
      <div className="absolute inset-0 blueprint-bg opacity-40" />
      <div className="container relative py-20 md:py-28">
        <Reveal>
          <div className="text-gold uppercase tracking-[0.3em] text-xs mb-3">About MITC SPC</div>
          <h1 className="font-display text-5xl md:text-7xl text-bone leading-tight max-w-4xl">
            A decade of building <span className="text-gradient-gold">strength</span> across Oman.
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-lg">
            Modern Investment and Trading Company SPC has grown into one of Oman's trusted construction and manpower partners — combining technical capability, disciplined delivery, and a workforce that takes pride in every project.
          </p>
        </Reveal>
      </div>
    </section>

    <section className="container py-16 grid md:grid-cols-3 gap-6">
      {[
        { icon: Award, label: "Years experience", end: 10, suffix: "+" },
        { icon: HardHat, label: "Skilled workforce", end: 500, suffix: "+" },
        { icon: Hammer, label: "Projects delivered", end: 102, suffix: "+" },
      ].map((s, i) => {
        const I = s.icon;
        return (
          <Reveal key={s.label} delay={i * 80}>
            <div className="p-8 rounded-xl border border-border bg-card">
              <I className="text-gold mb-4" />
              <div className="font-display text-5xl text-gradient-gold"><Counter end={s.end} suffix={s.suffix} /></div>
              <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{s.label}</div>
            </div>
          </Reveal>
        );
      })}
    </section>

    {/* Owner */}
    <section className="container py-16 md:py-24 border-t border-border">
      <div className="grid md:grid-cols-5 gap-10 items-center">
        <Reveal className="md:col-span-2">
          <div className="relative aspect-square rounded-2xl border border-gold/40 overflow-hidden bg-card">
            <div className="absolute inset-0 blueprint-bg opacity-40" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="hsl(44 75% 68%)" />
                  <stop offset="100%" stopColor="hsl(41 55% 44%)" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="78" fill="none" stroke="url(#ringg)" strokeWidth="2" />
              <circle cx="100" cy="80" r="28" fill="hsl(40 30% 96%)" />
              <path d="M50 170 Q100 120 150 170 Z" fill="hsl(40 30% 96%)" />
              <rect x="92" y="105" width="16" height="6" fill="hsl(41 55% 54%)" />
            </svg>
          </div>
        </Reveal>
        <Reveal className="md:col-span-3" delay={120}>
          <div className="text-gold uppercase tracking-[0.3em] text-xs mb-3">Owner & Founder</div>
          <h2 className="font-display text-4xl md:text-5xl text-bone">Mr. Mohammad Rahmat</h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            With over a decade of leadership in construction and manpower supply, Mr. Mohammad Rahmat founded MITC SPC on a simple principle: deliver quality work with people you can trust. Under his direction, the company has grown to serve clients across Oman with a workforce of more than 500 skilled professionals and a portfolio of 102+ completed and ongoing projects.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {["Hands-on project leadership", "Long-term client relationships", "Workforce development focus", "Commitment to safety & quality"].map((p) => (
              <div key={p} className="flex items-center gap-2 text-sm text-bone/90">
                <ShieldCheck size={16} className="text-gold" /> {p}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    {/* Vision & Mission */}
    <section className="container py-16 md:py-24 grid md:grid-cols-2 gap-6">
      {[
        { icon: Eye, title: "Our Vision", body: "To be Oman's most trusted partner in construction and manpower — recognized for the strength of our people and the integrity of our work." },
        { icon: Target, title: "Our Mission", body: "Deliver dependable construction services and a skilled workforce that empowers our clients to build with confidence, on time and on budget." },
      ].map((c, i) => {
        const I = c.icon;
        return (
          <Reveal key={c.title} delay={i * 100}>
            <div className="h-full p-8 rounded-xl border border-border bg-card hover:border-gold/60 transition-colors">
              <div className="h-12 w-12 rounded-lg gradient-gold flex items-center justify-center text-ink mb-5"><I /></div>
              <h3 className="font-display text-2xl text-bone tracking-wide mb-3">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.body}</p>
            </div>
          </Reveal>
        );
      })}
    </section>
  </Layout>
);

export default About;
