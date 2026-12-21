import { Activity, ArrowRight, HelpCircle, User } from 'lucide-react';

const iconMap = {
  activity: Activity,
  user: User,
  help: HelpCircle,
};

export default function HeroSection({
  data,
  onSelectArticle,
  onOpenSubmitPost,
}) {
  if (!data) return null;

  const {
    eyebrow,
    title,
    description,
    primaryCta,
    secondaryCta,
    featuredLabel,
    featuredArticle,
    quickAccessCards = [],
  } = data;

  return (
    <section id="beranda" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
              {eyebrow}
            </p>
            <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#komunitas"
                className="inline-flex items-center gap-2 border border-[#0F3D6E] bg-[#0F3D6E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B2E54]"
              >
                {primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenSubmitPost}
                className="inline-flex items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
              >
                {secondaryCta}
              </button>
            </div>
          </div>

          {featuredArticle && (
            <aside className="border border-slate-200 bg-white p-6 transition-colors hover:border-[#0F3D6E] lg:col-span-5">
              <span className="inline-block border-l-2 border-[#0F3D6E] pl-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                {featuredLabel}
              </span>
              <p className="mt-3 text-xs font-medium text-slate-500">
                {featuredArticle.category}
              </p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-slate-900">
                <button
                  type="button"
                  onClick={() => onSelectArticle?.(featuredArticle)}
                  className="text-left transition-colors hover:text-[#0F3D6E]"
                >
                  {featuredArticle.title}
                </button>
              </h2>
              <div className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-600">
                <p className="font-medium text-slate-800">{featuredArticle.author}</p>
                <p className="text-xs text-slate-500">{featuredArticle.affiliation}</p>
                <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <span>{featuredArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle?.(featuredArticle)}
                    className="font-semibold text-[#0F3D6E] hover:underline"
                  >
                    Baca
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>

        {quickAccessCards.length > 0 && (
          <div className="mt-10 border-t border-slate-200 pt-8">
            <div className="grid gap-4 md:grid-cols-3">
              {quickAccessCards.map((card) => {
                const IconComponent = iconMap[card.icon] || Activity;
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    className="group flex flex-col justify-between border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F3D6E]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-slate-200 bg-slate-50 text-[#0F3D6E] transition-colors group-hover:border-[#0F3D6E] group-hover:bg-[#0F3D6E] group-hover:text-white">
                            <IconComponent className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              {card.subtitle}
                            </p>
                            <h2 className="text-base font-semibold text-slate-900 group-hover:text-[#0F3D6E]">
                              {card.title}
                            </h2>
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D6E]">
                      <span>{card.ctaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
