import { useEffect, useState } from 'react';
import {
  Bookmark,
  Calendar,
  Clock,
  Heart,
  MessageSquare,
  Send,
  User,
  X,
} from 'lucide-react';
import { defaultThumbnailByCategory } from '../data/mockData';

export default function ArticleModal({
  article,
  currentUser,
  isLiked = false,
  isBookmarked = false,
  onClose,
  onToggleLike,
  onToggleBookmark,
  onAddComment,
  onAuthorClick,
}) {
  const [commentText, setCommentText] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!article) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [article, onClose]);

  if (!article) return null;

  const fallbackThumbnail =
    defaultThumbnailByCategory[article.category] ||
    '/thumbnails/di-balik-makalah.svg';
  const thumbnailSrc =
    !imgFailed && article.thumbnail ? article.thumbnail : fallbackThumbnail;

  const paragraphs =
    Array.isArray(article.content) && article.content.length > 0
      ? article.content
      : [article.excerpt];

  const comments = Array.isArray(article.comments) ? article.comments : [];
  const likesCount = (article.likesCount ?? 0) + (isLiked ? 1 : 0);
  const commenterName = currentUser ? currentUser.name : 'Peneliti Tamu';
  const commenterAffiliation = currentUser
    ? currentUser.affiliation
    : 'Pengunjung IRC';

  const handleSubmitComment = (event) => {
    event.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    onAddComment?.(article.id, {
      id: `cmt-${Date.now()}`,
      author: commenterName,
      affiliation: commenterAffiliation,
      date: 'Baru saja',
      text: trimmed,
    });
    setCommentText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-slate-200 bg-white">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-l-2 border-[#0F3D6E] pl-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
              {article.category}
            </span>
            {article.journal && (
              <span className="border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {article.journal}
              </span>
            )}
            {article.communityName && (
              <span className="border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-500">
                {article.communityName}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela baca artikel"
            className="shrink-0 border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8">
          <h2
            id="article-modal-title"
            className="font-serif text-2xl font-bold leading-snug text-slate-900 sm:text-3xl"
          >
            {article.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <User className="h-3.5 w-3.5 text-[#0F3D6E]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onAuthorClick?.(article.author)}
                className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-[#0F3D6E] hover:decoration-[#0F3D6E]"
              >
                {article.author}
              </button>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500">{article.affiliation}</span>
            </div>

            <div className="flex items-center gap-4 text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {article.date}
              </span>
              {article.readTime && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
              )}
            </div>
          </div>

          {thumbnailSrc && (
            <div className="mt-6 overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src={thumbnailSrc}
                alt={article.thumbnailAlt || article.title}
                onError={() => setImgFailed(true)}
                className="aspect-[16/9] max-h-72 w-full object-cover"
              />
            </div>
          )}

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-800">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={isLiked}
                onClick={() => onToggleLike?.(article.id)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors ${
                  isLiked
                    ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
                }`}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  fill={isLiked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>Apresiasi ({likesCount})</span>
              </button>

              <button
                type="button"
                aria-pressed={isBookmarked}
                onClick={() => onToggleBookmark?.(article.id)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors ${
                  isBookmarked
                    ? 'border-[#0F3D6E] bg-slate-50 text-[#0F3D6E]'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
                }`}
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              {comments.length} komentar diskusi
            </span>
          </div>

          <section aria-label="Diskusi artikel" className="mt-6">
            <h3 className="font-serif text-lg font-semibold text-slate-900">
              Diskusi &amp; Komentar Sejawat
            </h3>

            <form
              onSubmit={handleSubmitComment}
              className="mt-4 border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Berkomentar sebagai{' '}
                  <strong className="font-semibold text-slate-900">
                    {commenterName}
                  </strong>{' '}
                  <span className="text-slate-500">({commenterAffiliation})</span>
                </span>
              </div>

              <textarea
                rows={3}
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Tulis tanggapan metodologis, pertanyaan, atau catatan diskusi ilmiah..."
                aria-label="Tulis komentar"
                className="w-full border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F3D6E] focus:outline-none"
              />

              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="inline-flex items-center gap-1.5 border border-[#0F3D6E] bg-[#0F3D6E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B2E54] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Kirim Komentar
                </button>
              </div>
            </form>

            {comments.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {comments.map((comment) => (
                  <li
                    key={comment.id}
                    className="border border-slate-200 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-slate-900">
                          {comment.author}
                        </span>
                        <span className="mx-1.5 text-slate-400" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-slate-500">
                          {comment.affiliation}
                        </span>
                      </div>
                      <span className="text-slate-400">{comment.date}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {comment.text}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-slate-500">
                Belum ada komentar pada tulisan ini. Jadilah yang pertama memulai diskusi.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
