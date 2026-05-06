export const SectionHeading = ({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) => (
  <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} mb-12`}>
    {eyebrow && <div className="text-gold uppercase tracking-[0.3em] text-xs mb-3">{eyebrow}</div>}
    <h2 className="font-display text-4xl md:text-5xl text-bone leading-tight">{title}</h2>
    {subtitle && <p className="text-muted-foreground mt-4 text-base md:text-lg">{subtitle}</p>}
  </div>
);
