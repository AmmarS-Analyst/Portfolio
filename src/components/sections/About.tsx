import { useFadeIn } from '@/hooks/useFadeIn'

export default function About() {
  const ref = useFadeIn()

  return (
    <section id="about" className="py-24">
      <div ref={ref} className="section-container fade-in-section">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          About
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold sm:text-4xl">
          Building for brands &amp; backends
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <p className="text-base leading-relaxed text-muted-foreground">
            I&apos;m a full stack developer based in Bahrain, currently at
            Ignite Bahrain where I build web interfaces for major Gulf brands
            including Zain (Bede), Hyundai Bahrain, and PrintMeOnline. I focus on
            pixel-perfect UI, high performance, and shipping features that
            actually move the business forward.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Beyond frontend work, I engineer AI automations via WhatsApp and n8n
            — chatbots that perform CRUD operations, onboarding flows, and
            webhook integrations. I&apos;ve also worked as a data analyst
            processing 2.5M+ rows of QA data, and I enjoy systems-level work
            like my Rust DNS content filter.
          </p>
        </div>
      </div>
    </section>
  )
}
