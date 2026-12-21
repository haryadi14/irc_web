import { useEffect, useState } from 'react';
import { FilePlus2, UserCheck, X } from 'lucide-react';
import {
  defaultThumbnailByCategory,
  demoResearcherUser,
  submitTags,
} from '../data/mockData';

export default function SubmitPostModal({
  isOpen,
  currentUser,
  communities = [],
  onClose,
  onSubmitPost,
  onOpenAuth,
  onUseDemoUser,
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(submitTags[0]);
  const [communityId, setCommunityId] = useState(() => communities[0]?.id || '');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle('');
    setCategory(submitTags[0]);
    setCommunityId(communities[0]?.id || '');
    setExcerpt('');
    setBody('');
    setThumbnailUrl('');
    setErrorMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    if (!currentUser) {
      setErrorMessage(
        'Silakan masuk terlebih dahulu atau gunakan akun tamu/demo peneliti sebelum menerbitkan tulisan.'
      );
      return;
    }

    if (!title.trim() || !excerpt.trim()) {
      setErrorMessage('Judul artikel dan ringkasan wajib diisi.');
      return;
    }

    const selectedCommunity = communities.find((c) => c.id === communityId);
    const trimmedBody = body.trim();
    const paragraphs = trimmedBody
      ? trimmedBody
          .split(/\n\s*\n/)
          .map((item) => item.trim())
          .filter(Boolean)
      : [excerpt.trim()];

    const fallbackThumb =
      defaultThumbnailByCategory[category] || '/thumbnails/di-balik-makalah.svg';
    const trimmedThumbnail = thumbnailUrl.trim();
    const safeThumbnail =
      trimmedThumbnail && /^https?:\/\/|^\//i.test(trimmedThumbnail)
        ? trimmedThumbnail
        : fallbackThumb;

    const wordCount = `${excerpt} ${trimmedBody}`.trim().split(/\s+/).length;
    const readMinutes = Math.max(2, Math.ceil(wordCount / 160));

    onSubmitPost?.({
      id: `post-${Date.now()}`,
      category,
      journal: selectedCommunity
        ? selectedCommunity.discipline
        : 'Kontribusi Komunitas IRC',
      communityName: selectedCommunity?.name,
      thumbnail: safeThumbnail,
      thumbnailAlt: `Ilustrasi untuk ${title.trim()}`,
      title: title.trim(),
      excerpt: excerpt.trim(),
      author: currentUser.name,
      affiliation: currentUser.affiliation,
      date: '21 Desember 2026',
      readTime: `${readMinutes} menit baca`,
      likesCount: 0,
      commentsCount: 0,
      content: paragraphs,
      comments: [],
    });

    resetForm();
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-post-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-slate-200 bg-white">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <FilePlus2 className="h-4 w-4 text-[#0F3D6E]" aria-hidden="true" />
            <h2
              id="submit-post-title"
              className="font-serif text-lg font-bold text-slate-900"
            >
              Kirim Tulisan &amp; Catatan Riset
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir kirim tulisan"
            className="border border-slate-200 p-1.5 text-slate-600 hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5">
          {currentUser ? (
            <div className="mb-5 flex items-center justify-between border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <UserCheck className="h-4 w-4 text-[#0F3D6E]" aria-hidden="true" />
                <span>
                  Penulis aktif:{' '}
                  <strong className="font-semibold text-slate-900">
                    {currentUser.name}
                  </strong>{' '}
                  ({currentUser.affiliation})
                </span>
              </div>
            </div>
          ) : (
            <div className="mb-5 border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">
                Masuk untuk menerbitkan tulisan dengan identitas peneliti Anda
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Anda perlu akun aktif sebelum mempublikasikan draf ke Latest Posts.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="border border-[#0F3D6E] bg-[#0F3D6E] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0B2E54]"
                >
                  Sign In / Register
                </button>
                <button
                  type="button"
                  onClick={onUseDemoUser}
                  className="border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
                >
                  Masuk sebagai Tamu / Demo ({demoResearcherUser.name})
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <p
                role="alert"
                className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {errorMessage}
              </p>
            )}

            <div>
              <label
                htmlFor="post-title"
                className="block text-xs font-semibold text-slate-700"
              >
                Judul Artikel
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Contoh: Catatan Validasi Lapangan Sensor Kualitas Air"
                className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="post-category"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Kategori / Tag
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                >
                  {submitTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="post-community"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Komunitas Tujuan
                </label>
                <select
                  id="post-community"
                  value={communityId}
                  onChange={(event) => setCommunityId(event.target.value)}
                  className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                >
                  {communities.map((community) => (
                    <option key={community.id} value={community.id}>
                      {community.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="post-excerpt"
                className="block text-xs font-semibold text-slate-700"
              >
                Ringkasan Editorial
              </label>
              <textarea
                id="post-excerpt"
                rows={2}
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                placeholder="Ringkasan singkat temuan atau latar belakang riset dalam 1-2 kalimat..."
                className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="post-body"
                className="block text-xs font-semibold text-slate-700"
              >
                Isi Artikel Lengkap (Pisahkan paragraf dengan baris kosong)
              </label>
              <textarea
                id="post-body"
                rows={5}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                placeholder="Tuliskan konteks penelitian, tantangan metodologi, serta pelajaran utama bagi komunitas..."
                className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="post-thumbnail"
                className="block text-xs font-semibold text-slate-700"
              >
                URL Thumbnail (Opsional)
              </label>
              <input
                id="post-thumbnail"
                type="url"
                value={thumbnailUrl}
                onChange={(event) => setThumbnailUrl(event.target.value)}
                placeholder="Kosongkan untuk menggunakan ilustrasi editorial bawaan"
                className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="border border-[#0F3D6E] bg-[#0F3D6E] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B2E54]"
              >
                Terbitkan ke Latest Posts
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
