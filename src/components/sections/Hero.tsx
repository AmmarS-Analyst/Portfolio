import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile, stats } from '@/data/profile'
import BlurText from '@/components/react-bits/BlurText'
import Aurora from '@/components/react-bits/Aurora'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Hero() {
  const scrollToWork = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <Aurora
        className="opacity-40"
        colorStops={['#0e7490', '#22d3ee', '#164e63']}
        amplitude={0.8}
        blend={0.6}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]" />

      <div className="section-container relative z-10 grid gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <Badge
            variant="outline"
            className="mb-6 border-primary/30 bg-primary/10 text-primary"
          >
            <MapPin className="mr-1 size-3" />
            {profile.location}
          </Badge>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <BlurText
              text={profile.shortName}
              delay={80}
              animateBy="letters"
              className="block text-foreground"
            />
          </h1>

          <p className="mt-4 max-w-xl text-lg text-muted-foreground sm:text-xl">
            {profile.title}
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground/90">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={scrollToWork}>
              View my work
              <ArrowDown className="size-4" />
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4" />
                Contact
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="size-4" />
                GitHub
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="size-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`glass-panel rounded-2xl p-5 ${i === 0 ? 'col-span-2' : ''}`}
            >
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-primary sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
