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
        <div className="mx-auto grid min-h-[500px] max-w-[1600px] lg:min-h-[540px] lg:grid-cols-[1.04fr_.96fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold tracking-wide text-white sm:text-sm">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--brand-green)]" />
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
                className="btn-primary min-h-14 rounded-full px-7"
              >
                {actionLabel}
              </a>
              {secondaryActionLabel && secondaryActionHref && (
                <a
                  href={secondaryActionHref}
                  className="btn-secondary min-h-14 rounded-full border-white/60 bg-transparent px-7 text-white hover:bg-white/10"
                >
                  {secondaryActionLabel} <span aria-hidden="true" className="ml-2">→</span>
                </a>
              )}
            </div>
          </div>
          <div className="relative min-h-[280px] w-full self-stretch overflow-hidden lg:min-h-[540px]">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#082b50]/20 via-transparent to-transparent lg:hidden" />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[43%] hidden h-40 w-40 rotate-[-18deg] rounded-[2rem] border-[18px] border-white/[.035] lg:block" />
      </section>
    );
  }

  return (
    <section id={id} className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-[#082b50] py-16 text-white sm:py-20 lg:min-h-[540px] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold tracking-wide text-white sm:text-sm">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--brand-green)]" />
            {eyebrow}
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">{description}</p>
          <a href={actionHref} className="btn-primary mt-8 min-h-14 rounded-full px-7">{actionLabel}</a>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[36px] border-white/[.035]" />
    </section>
  );
}
