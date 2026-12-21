import { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { demoResearcherUser } from '../data/mockData';

function computeInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AuthModal({
  isOpen,
  initialMode = 'signin',
  onClose,
  onAuthenticate,
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Mohon lengkapi alamat email dan kata sandi.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim() || !affiliation.trim()) {
        setErrorMessage('Nama lengkap dan institusi afiliasi wajib diisi.');
        return;
      }

      onAuthenticate?.({
        id: `user-${Date.now()}`,
        name: name.trim(),
        initials: computeInitials(name),
        affiliation: affiliation.trim(),
        role: role.trim() || 'Peneliti Anggota',
        email: email.trim(),
      });
      onClose?.();
      return;
    }

    const derivedName =
      name.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

    onAuthenticate?.({
      id: `user-${Date.now()}`,
      name: derivedName,
      initials: computeInitials(derivedName),
      affiliation: affiliation.trim() || 'Anggota Riset IRC',
      role: 'Peneliti Terdaftar',
      email: email.trim(),
    });
    onClose?.();
  };

  const handleDemoLogin = () => {
    onAuthenticate?.(demoResearcherUser);
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div className="w-full max-w-md border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center border border-[#0F3D6E] bg-[#0F3D6E] text-white">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <h2
              id="auth-modal-title"
              className="font-serif text-lg font-bold text-slate-900"
            >
              {mode === 'signin' ? 'Sign In ke IRC' : 'Register Akun Peneliti'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela autentikasi"
            className="border border-slate-200 p-1.5 text-slate-600 hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMessage('');
            }}
            className={`py-2.5 transition-colors ${
              mode === 'signin'
                ? 'border-b-2 border-[#0F3D6E] bg-white text-[#0F3D6E]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMessage('');
            }}
            className={`py-2.5 transition-colors ${
              mode === 'register'
                ? 'border-b-2 border-[#0F3D6E] bg-white text-[#0F3D6E]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {errorMessage && (
            <p
              role="alert"
              className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {errorMessage}
            </p>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nama Lengkap &amp; Gelar
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Contoh: Dr. Raka Pradipta"
                  className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-affiliation"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Institusi / Afiliasi
                </label>
                <input
                  id="auth-affiliation"
                  type="text"
                  value={affiliation}
                  onChange={(event) => setAffiliation(event.target.value)}
                  placeholder="Contoh: Universitas Indonesia"
                  className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-role"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Jabatan / Bidang Riset (Opsional)
                </label>
                <input
                  id="auth-role"
                  type="text"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  placeholder="Contoh: Peneliti Ekologi Komputasional"
                  className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-semibold text-slate-700"
            >
              Email Akademik
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@institusi.ac.id"
              className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold text-slate-700"
            >
              Kata Sandi
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimal 6 karakter"
              className="mt-1.5 w-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full border border-[#0F3D6E] bg-[#0F3D6E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B2E54]"
          >
            {mode === 'signin' ? 'Sign In' : 'Buat Akun Peneliti'}
          </button>

          <div className="border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
            >
              Masuk Cepat sebagai Tamu / Peneliti Demo ({demoResearcherUser.name})
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
