import { ExternalLink, GitPullRequest } from 'lucide-react'
import { openSource } from '@/data/openSource'
import { useFadeIn } from '@/hooks/useFadeIn'
import { Button } from '@/components/ui/button'

export default function OpenSourceSection() {
  const ref = useFadeIn()

  return (
    <section id="open-source" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Open Source
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Community contributions
        </h2>

        <div className="glass-panel mt-10 rounded-2xl p-8 lg:p-10">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <GitPullRequest className="size-6 text-primary" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold">
                {openSource.project}
              </h3>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {openSource.description}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-2">
            {openSource.contributions.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a
                href={openSource.upstream}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-4" />
                Upstream repo
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a
                href={openSource.fork}
                target="_blank"
                rel="noopener noreferrer"
              >
                My fork
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a
                href={openSource.homepage}
                target="_blank"
                rel="noopener noreferrer"
              >
                Documentation
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
