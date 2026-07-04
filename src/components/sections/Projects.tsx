import { useState } from 'react'
import { ExternalLink, Github, Star } from 'lucide-react'
import {
  projects,
  projectCategories,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects'
import { useFadeIn } from '@/hooks/useFadeIn'
import SpotlightCard from '@/components/react-bits/SpotlightCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function ProjectCardContent({ project }: { project: ProjectItem }) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold">
          {project.title}
        </h3>
        {project.featured && (
          <Star className="size-4 shrink-0 fill-amber-400 text-amber-400" />
        )}
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Badge key={tech} variant="secondary" className="text-[10px] font-normal">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        {project.github && (
          <Button variant="outline" size="sm" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="size-3.5" />
              Code
            </a>
          </Button>
        )}
        {project.demo && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-3.5" />
              Live
            </a>
          </Button>
        )}
      </div>
    </>
  )
}

export default function Projects() {
  const ref = useFadeIn()
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Projects
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Code &amp; case studies
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                activeCategory !== cat.id &&
                  'border-white/10 bg-transparent hover:bg-white/5',
              )}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) =>
            project.featured ? (
              <SpotlightCard
                key={project.id}
                className="flex h-full flex-col p-6"
              >
                <ProjectCardContent project={project} />
              </SpotlightCard>
            ) : (
              <div
                key={project.id}
                className="glass-panel flex h-full flex-col rounded-2xl p-6"
              >
                <ProjectCardContent project={project} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
