import { Layout } from "@/components/site/Layout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/services";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Services = () => (
  <Layout>
    <section className="container py-20 md:py-28">
      <Reveal>
        <SectionHeading eyebrow="Our Services" title="Built for projects of every scale" subtitle="Four integrated service lines, one accountable partner." />
      </Reveal>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => {
          const I = s.icon;
          return (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group h-full p-8 rounded-xl border border-border bg-card hover:border-gold/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
                <div className="flex items-start gap-5">
                  <div className="h-14 w-14 shrink-0 rounded-lg gradient-gold flex items-center justify-center text-ink group-hover:scale-110 transition-transform">
                    <I size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-bone tracking-wide mb-2">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm text-bone/90">
                          <Check size={14} className="text-gold" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="gradient-gold text-ink font-semibold">
            <Link to="/contact">Discuss your project <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default Services;
