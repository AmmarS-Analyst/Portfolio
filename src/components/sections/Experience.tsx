import { Briefcase } from 'lucide-react'
import { experience } from '@/data/experience'
import { useFadeIn } from '@/hooks/useFadeIn'
import { Badge } from '@/components/ui/badge'

export default function Experience() {
  const ref = useFadeIn()

  return (
    <section id="experience" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Experience
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Where I&apos;ve worked
        </h2>

        <div className="relative mt-12">
          <div className="absolute left-[19px] top-2 hidden h-[calc(100%-16px)] w-px bg-white/10 md:block" />

          <div className="flex flex-col gap-8">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="glass-panel relative rounded-2xl p-6 md:ml-10 md:pl-8"
              >
                <div className="absolute -left-10 top-8 hidden size-10 items-center justify-center rounded-full border border-primary/30 bg-[#0a0a0f] md:flex">
                  <Briefcase className="size-4 text-primary" />
                </div>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-primary">{item.company}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-xs">
                      {item.period}
                    </Badge>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
