import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Counter } from "@/components/site/Counter";
import { HardHat, Wrench, Users, Cog } from "lucide-react";

const groups = [
  { icon: HardHat, label: "Engineers & Supervisors", end: 60 },
  { icon: Cog, label: "Technicians & Operators", end: 140 },
  { icon: Users, label: "Skilled Laborers", end: 240 },
  { icon: Wrench, label: "Support & Logistics", end: 60 },
];

const Workforce = () => (
  <Layout>
    <section className="container py-20 md:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Our People"
          title="500+ skilled hands behind every project"
          subtitle="A diverse, vetted workforce — ready to mobilize where and when our clients need them."
        />
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {groups.map((g, i) => {
          const I = g.icon;
          return (
            <Reveal key={g.label} delay={i * 80}>
              <div className="p-8 rounded-xl border border-border bg-card text-center hover:border-gold/60 hover:-translate-y-1 transition-all">
                <div className="mx-auto h-14 w-14 rounded-lg gradient-gold flex items-center justify-center text-ink mb-4"><I /></div>
                <div className="font-display text-5xl text-gradient-gold"><Counter end={g.end} suffix="+" /></div>
                <div className="mt-2 text-sm text-muted-foreground">{g.label}</div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-xl border border-border bg-card">
            <h3 className="font-display text-2xl text-bone mb-3">Recruitment & Vetting</h3>
            <p className="text-muted-foreground leading-relaxed">Every worker is screened for skill, certification, and reliability. We handle visa processing, accommodation, and ongoing welfare in line with Oman's labour standards.</p>
          </div>
          <div className="p-8 rounded-xl border border-border bg-card">
            <h3 className="font-display text-2xl text-bone mb-3">Training & Safety</h3>
            <p className="text-muted-foreground leading-relaxed">Continuous on-site training and HSE briefings ensure our crews work safely and to specification, protecting both people and project timelines.</p>
          </div>
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default Workforce;
