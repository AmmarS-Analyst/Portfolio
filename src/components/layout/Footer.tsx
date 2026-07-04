import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-container">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-[family-name:var(--font-heading)] text-lg font-semibold">
              {profile.shortName}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.title}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="GitHub"
            >
              <Github className="size-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Email"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <Separator className="my-6 bg-white/10" />

        <p className="text-center text-xs text-muted-foreground">
          © {year} {profile.name}. Built with React, Vite & shadcn/ui.
        </p>
      </div>
    </footer>
  )
}
