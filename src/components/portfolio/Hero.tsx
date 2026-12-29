/** The name is set out like a measured drawing: a dimension line runs beneath each word. */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col overflow-hidden">
      <div aria-hidden="true" className="drafting-grid absolute inset-0 -z-10" />

      <div className="page-width flex grow flex-col justify-between gap-12 pt-12 pb-10 md:pt-16 md:pb-14">
        {/* Sized in container units so the name spans the content width at every breakpoint. */}
        <div className="@container my-auto">
          <div className="grid grid-cols-2 text-[39cqw] sm:grid-cols-[max-content_max-content] sm:text-[21.2cqw]">
            <h1
              id="hero-heading"
              className="col-span-full pb-[0.23em] font-display leading-[0.82] font-light tracking-[-0.03em] sm:grid sm:grid-cols-subgrid"
            >
              <span className="block sm:pr-[0.17em]">Favour</span>{' '}
              <em className="block text-quiet">Ogabi</em>
            </h1>
            <Dimension label="Architect" />
            <Dimension label="Lagos, Nigeria" closing />
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[46ch] text-lg leading-relaxed text-body">
            Designing spaces that speak to the human experience — where structural precision meets purpose, and every
            building is a story told in form and light.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-2">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center bg-ink px-7 text-paper transition-colors hover:bg-bronze"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-bronze"
            >
              View projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Dimension({ label, closing = false }: { label: string; closing?: boolean }) {
  return (
    <p className="dimension text-base text-bronze md:text-lg">
      <span aria-hidden="true" className="dimension-tick left-0" />
      {closing && <span aria-hidden="true" className="dimension-tick right-0" />}
      {label}
    </p>
  )
}
