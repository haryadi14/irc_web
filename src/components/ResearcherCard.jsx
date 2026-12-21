import { Check, UserPlus } from 'lucide-react';

export default function ResearcherCard({
  researcher,
  isFollowing = false,
  isHighlighted = false,
  onToggleFollow,
}) {
  if (!researcher) return null;

  const baseFollowers = researcher.followersCount ?? 0;
  const displayedFollowers = baseFollowers + (isFollowing ? 1 : 0);

  return (
    <article
      id={researcher.id}
      className={`flex flex-col justify-between border bg-white p-5 transition-colors ${
        isHighlighted
          ? 'border-[#0F3D6E] ring-1 ring-[#0F3D6E]'
          : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex items-start gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-200 bg-slate-50 text-sm font-semibold text-[#0F3D6E]"
            aria-hidden="true"
          >
            {researcher.initials}
          </div>
          <div>
            <h3 className="text-base font-semibold leading-snug text-slate-900">
              {researcher.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">{researcher.role}</p>
          </div>
        </div>

        <dl className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Afiliasi</dt>
            <dd className="text-right font-medium text-slate-800">
              {researcher.affiliation}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Bidang</dt>
            <dd className="text-right text-slate-700">{researcher.field}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Publikasi</dt>
            <dd className="text-right font-medium text-slate-800">
              {researcher.publicationsCount} karya
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Pengikut</dt>
            <dd className="text-right font-medium text-slate-800">
              {displayedFollowers.toLocaleString('id-ID')}
            </dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        aria-pressed={isFollowing}
        onClick={() => onToggleFollow?.(researcher.id)}
        className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 border px-3 py-2 text-xs font-medium transition-colors ${
          isFollowing
            ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
            : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
        }`}
      >
        {isFollowing ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Mengikuti
          </>
        ) : (
          <>
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Follow
          </>
        )}
      </button>
    </article>
  );
}
