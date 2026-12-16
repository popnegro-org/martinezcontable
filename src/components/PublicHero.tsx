type PublicHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  id?: string;
  imageSrc?: string;
  imageAlt?: string;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
};

export default function PublicHero({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  id,
  imageSrc,
  imageAlt = "",
  secondaryActionLabel,
  secondaryActionHref,
}: PublicHeroProps) {
  if (imageSrc) {
    return (
      <section id={id} className="relative isolate overflow-hidden bg-[#082b50] text-white">
        <div className="mx-auto grid min-h-[520px] max-w-[1600px] lg:min-h-[570px] lg:grid-cols-[1.04fr_.96fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold tracking-wide text-white sm:text-sm">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#00b982]" />
              {eyebrow}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={actionHref}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#00ad78] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#009968] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {actionLabel}
              </a>
              {secondaryActionLabel && secondaryActionHref && (
                <a
                  href={secondaryActionHref}
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {secondaryActionLabel} <span aria-hidden="true" className="ml-2">→</span>
                </a>
              )}
            </div>
          </div>
          <div className="relative aspect-video w-full min-h-0 self-center overflow-hidden">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#082b50]/20 via-transparent to-transparent lg:hidden" />
            <div className="absolute inset-y-0 left-0 hidden w-16 bg-[#00ad78] lg:block [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-y-0 left-0 hidden w-12 bg-[#082b50] lg:block [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[43%] hidden h-40 w-40 rotate-[-18deg] rounded-[2rem] border-[18px] border-white/[.035] lg:block" />
      </section>
    );
  }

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
