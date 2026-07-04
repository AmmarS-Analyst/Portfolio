import { ExternalLink } from 'lucide-react'
import { clients } from '@/data/clients'
import { useFadeIn } from '@/hooks/useFadeIn'
import { Badge } from '@/components/ui/badge'

export default function Clients() {
  const ref = useFadeIn()

  return (
    <section id="clients" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Clients
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Selected brands &amp; platforms
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Enterprise web interfaces, CMS platforms, and full-stack products
          shipped for Gulf brands and international clients.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((client) => (
            <a
              key={client.name}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex flex-col rounded-2xl p-5 transition-all hover:border-primary/30 hover:bg-white/[0.07]"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 font-[family-name:var(--font-heading)] text-lg font-bold text-primary">
                  {client.initial}
                </div>
                <ExternalLink className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-heading)] font-semibold">
                {client.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {client.role}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {client.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-[10px] font-normal"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
