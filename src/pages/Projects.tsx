import { useMemo, useState } from "react";
import { Layout } from "@/components/site/Layout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { projects } from "@/data/services";

const filters = ["All", "Residential", "Commercial", "Infrastructure"] as const;

const Projects = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = useMemo(() => filter === "All" ? projects : projects.filter(p => p.type === filter), [filter]);
  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <Reveal>
          <SectionHeading eyebrow="Our Projects" title="102+ projects delivered across Oman" subtitle="A glimpse at recent and ongoing work — built by our crews, on our standard." />
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${filter === f ? "gradient-gold text-ink border-transparent font-semibold" : "border-border text-bone/80 hover:border-gold hover:text-gold"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={i * 50}>
              <ProjectCard {...p} />
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
