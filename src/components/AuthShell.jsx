/** Two-column login / sign-up layout from the Metro website: welcome text on the left, Clerk form on the right. */
export default function AuthShell({ eyebrow, title, text, bullets = [], children }) {
  return (
    <section className="relative overflow-hidden bg-secondary px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto grid max-w-[1800px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="hidden lg:block">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{eyebrow}</p>
          <h1 className="mt-6 font-serif text-5xl font-light leading-[0.95] tracking-[-0.02em] text-foreground md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{text}</p>
          <ul className="mt-10 space-y-4 text-xs uppercase tracking-[0.15em] text-muted-foreground">
            {bullets.map((b) => (
              <li key={b} className="border-t border-border pt-4">{b}</li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[440px]">{children}</div>
        </div>
      </div>
    </section>
  )
}
