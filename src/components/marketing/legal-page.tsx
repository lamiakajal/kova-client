import { Container } from '@/components/ui/container';

export interface LegalSection {
  id: string;
  title: string;
  body: string[];
}

/** A readable long-form page with a sticky contents list on wide screens. */
export function LegalPage({ sections, updated }: { sections: LegalSection[]; updated: string }) {
  return (
    <Container className="grid gap-10 py-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">On this page</p>
        <ol className="mt-4 space-y-2.5 text-sm">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-muted transition-colors hover:text-ink">
                {index + 1}. {section.title}
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <article className="max-w-3xl">
        <p className="text-sm text-muted">Last updated: {updated}</p>
        <div className="mt-8 space-y-12">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}
