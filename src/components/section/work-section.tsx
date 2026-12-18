/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";

function Logo({ src, alt }: { src: string; alt: string }) {
  if (!src) {
    return (
      <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-sm font-semibold text-muted-foreground">
        {alt.charAt(0)}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
    />
  );
}

export default function WorkSection() {
  return (
    <div className="w-full grid gap-8">
      {DATA.work.map((work) => (
        <div key={work.company + work.title} className="grid gap-3">
          <div className="flex items-center gap-x-3 justify-between w-full">
            <div className="flex items-center gap-x-3 flex-1 min-w-0">
              <Logo src={work.logoUrl} alt={work.company} />
              <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                <div className="font-semibold leading-none">{work.title}</div>
                <div className="font-sans text-sm text-muted-foreground">
                  {work.company}, {work.location}
                </div>
              </div>
            </div>
            <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
              {work.start} - {work.end}
            </div>
          </div>
          <ul className="ml-11 md:ml-13 grid gap-2 text-sm text-muted-foreground leading-relaxed list-disc pl-4 marker:text-border">
            {work.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
