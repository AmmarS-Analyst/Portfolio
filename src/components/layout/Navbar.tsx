import { useState } from 'react'
import { Menu } from 'lucide-react'
import { profile, navLinks } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const sectionIds = navLinks.map((l) => l.href.replace('#', ''))

export default function Navbar() {
  const activeSection = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/70 backdrop-blur-xl">
      <nav className="section-container flex h-16 items-center justify-between">
        <a
          href="#hero"
          className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-foreground"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('#hero')
          }}
        >
          {profile.initials}
          <span className="text-primary">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm transition-colors',
                    activeSection === id
                      ? 'bg-white/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a href={`mailto:${profile.email}`}>Get in touch</a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="border-white/10 bg-[#12121a]">
            <SheetHeader>
              <SheetTitle className="font-[family-name:var(--font-heading)]">
                Navigation
              </SheetTitle>
            </SheetHeader>
            <ul className="mt-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <Button asChild className="w-full">
                  <a href={`mailto:${profile.email}`}>Get in touch</a>
                </Button>
              </li>
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
