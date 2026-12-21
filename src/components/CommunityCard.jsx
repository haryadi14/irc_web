import { ArrowUpRight, Check, FileText, Users } from 'lucide-react';

export default function CommunityCard({
  community,
  isJoined = false,
  isHighlighted = false,
  onToggleJoin,
}) {
  if (!community) return null;

  const displayedMembers = community.membersCount + (isJoined ? 1 : 0);

  return (
    <article
      id={community.id}
      className={`flex flex-col justify-between border bg-white p-5 transition-colors ${
        isHighlighted
          ? 'border-[#0F3D6E] ring-1 ring-[#0F3D6E]'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
            {community.discipline}
          </p>
          {onToggleJoin && (
            <button
              type="button"
              aria-pressed={isJoined}
              onClick={() => onToggleJoin(community.id)}
              className={`inline-flex shrink-0 items-center gap-1 border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                isJoined
                  ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
              }`}
            >
              {isJoined && <Check className="h-3 w-3" aria-hidden="true" />}
              {isJoined ? 'Bergabung' : 'Ikuti Komunitas'}
            </button>
          )}
        </div>

        <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-slate-900">
          {community.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {community.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3.5 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {displayedMembers.toLocaleString('id-ID')} anggota
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {community.postsThisMonth} tulisan/bulan
          </span>
        </div>

        <a
          href={`#${community.id}`}
          aria-label={`Kunjungi ${community.name}`}
          className="inline-flex shrink-0 items-center gap-1 font-medium text-[#0F3D6E] hover:underline"
        >
          Lihat
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
