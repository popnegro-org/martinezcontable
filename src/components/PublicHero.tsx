type PublicHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  id?: string;
};

export default function PublicHero({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  id,
}: PublicHeroProps) {
  return (
    <section id={id} className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-sky-300">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{description}</p>
        <a
          href={actionHref}
          className="mt-8 inline-flex rounded-lg bg-[#07709b] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#055d80] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          {actionLabel}
        </a>
      </div>
    </section>
  );
}
