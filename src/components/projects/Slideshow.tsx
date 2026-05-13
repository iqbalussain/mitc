import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Slideshow = ({ images, alt }: { images: string[]; alt: string }) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const t = setInterval(() => setI((x) => (x + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [paused, images.length]);

  if (!images.length) return null;

  return (
    <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-secondary group" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {images.map((src, idx) => (
        <img key={src + idx} src={src} alt={`${alt} ${idx + 1}`} loading="lazy"
          className={cn("absolute inset-0 w-full h-full object-cover transition-opacity duration-700", idx === i ? "opacity-100" : "opacity-0")} />
      ))}
      {images.length > 1 && (
        <>
          <button onClick={() => setI((x) => (x - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-ink/70 text-bone hover:bg-gold hover:text-ink transition opacity-0 group-hover:opacity-100 grid place-items-center" aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setI((x) => (x + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-ink/70 text-bone hover:bg-gold hover:text-ink transition opacity-0 group-hover:opacity-100 grid place-items-center" aria-label="Next">
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`}
                className={cn("h-1.5 rounded-full transition-all", idx === i ? "w-8 bg-gold" : "w-1.5 bg-bone/40 hover:bg-bone/70")} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};