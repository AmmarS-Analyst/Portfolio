import { skillGroups } from '@/data/skills'
import { useFadeIn } from '@/hooks/useFadeIn'
import { Badge } from '@/components/ui/badge'

export default function Skills() {
  const ref = useFadeIn()

  return (
    <section id="skills" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Skills
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Tech stack
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.category} className="glass-panel rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-heading)] font-semibold text-primary">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="font-normal"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
