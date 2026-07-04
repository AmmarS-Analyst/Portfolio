import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '@/data/profile'
import { useFadeIn } from '@/hooks/useFadeIn'
import { Button } from '@/components/ui/button'

export default function Contact() {
  const ref = useFadeIn()

  return (
    <section id="contact" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            {profile.availability}. Reach out for full-stack development, web
            projects, data analytics, or AI automation work.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              {profile.location}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              {profile.phone}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4" />
                {profile.email}
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="size-4" />
                LinkedIn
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
          </div>
        </div>
      </div>
    </section>
  )
}
