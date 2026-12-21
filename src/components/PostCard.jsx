import { useState } from 'react';
import { Bookmark, Calendar, Clock, Heart, MessageSquare } from 'lucide-react';
import { defaultThumbnailByCategory } from '../data/mockData';

export default function PostCard({
  post,
  isBookmarked = false,
  isLiked = false,
  onToggleBookmark,
  onSelectArticle,
  onAuthorClick,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!post) return null;

  const fallbackThumbnail =
    defaultThumbnailByCategory[post.category] ||
    '/thumbnails/di-balik-makalah.svg';
  const thumbnailSrc =
    !imgFailed && post.thumbnail ? post.thumbnail : fallbackThumbnail;

  const commentsCount = Array.isArray(post.comments)
    ? post.comments.length
    : (post.commentsCount ?? 0);
  const likesCount = (post.likesCount ?? 0) + (isLiked ? 1 : 0);

  return (
    <article className="flex flex-col justify-between overflow-hidden border border-slate-200 bg-white transition-colors hover:border-slate-300">
      <div>
        {post.thumbnail && (
          <button
            type="button"
            onClick={() => onSelectArticle?.(post)}
            aria-label={`Baca artikel ${post.title}`}
            className="block w-full border-b border-slate-200 bg-slate-50 text-left"
          >
            <img
              src={thumbnailSrc}
              alt={post.thumbnailAlt || post.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="aspect-[16/9] w-full object-cover"
            />
          </button>
        )}

        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {typeof post.rank === 'number' && (
                <span className="inline-flex h-6 min-w-6 items-center justify-center border border-[#0F3D6E] bg-[#0F3D6E] px-1.5 text-xs font-semibold text-white">
                  #{post.rank}
                </span>
              )}
              <span className="border-l-2 border-[#0F3D6E] pl-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                {post.category}
              </span>
              {post.journal && (
                <span className="border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {post.journal}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark?.(post.id)}
              aria-pressed={isBookmarked}
              aria-label={`Simpan artikel ${post.title}`}
              className={`shrink-0 p-1 transition-colors ${
                isBookmarked
                  ? 'text-[#0F3D6E]'
                  : 'text-slate-400 hover:text-[#0F3D6E]'
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={isBookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>

          <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-slate-900">
            <button
              type="button"
              onClick={() => onSelectArticle?.(post)}
              className="text-left transition-colors hover:text-[#0F3D6E]"
            >
              {post.title}
            </button>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            <button
              type="button"
              onClick={() => onAuthorClick?.(post.author)}
              className="font-medium text-slate-800 hover:text-[#0F3D6E] hover:underline"
            >
              {post.author}
            </button>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{post.affiliation}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            {post.readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readTime}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              {likesCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              {commentsCount}
            </span>
          </div>
        </div>

        {post.viewsCount && (
          <p className="mt-2 text-[11px] font-medium text-slate-500">
            {post.viewsCount}
          </p>
        )}
      </div>
    </article>
  );
}
