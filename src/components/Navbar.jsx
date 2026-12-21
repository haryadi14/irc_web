import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  FilePlus2,
  FileText,
  LogOut,
  Menu,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';

export default function Navbar({
  navLinks = [],
  communities = [],
  searchQuery = '',
  onSearchChange,
  onClearSearch,
  searchResults = { articles: [], communities: [], researchers: [] },
  onSelectArticle,
  onSelectCommunity,
  onSelectResearcher,
  currentUser = null,
  onOpenAuth,
  onLogout,
  onOpenSubmitPost,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCommunitiesOpen, setMobileCommunitiesOpen] = useState(false);
  const [communitiesOpen, setCommunitiesOpen] = useState(false);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCommunitiesOpen(false);
      }
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setSearchDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setCommunitiesOpen(false);
        setSearchDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const hasQuery = searchQuery.trim().length > 0;
  const totalResults =
    searchResults.articles.length +
    searchResults.communities.length +
    searchResults.researchers.length;

  const handleSearchInput = (value) => {
    onSearchChange?.(value);
    setSearchDropdownOpen(value.trim().length > 0);
  };

  const handleClear = () => {
    onClearSearch?.();
    setSearchDropdownOpen(false);
  };

  const closeMobileDrawer = () => {
    setMobileMenuOpen(false);
    setMobileCommunitiesOpen(false);
  };

  const renderSearchResultsList = (onItemClickExtra) => (
    <div className="max-h-80 overflow-y-auto border border-slate-200 bg-white">
      {totalResults === 0 ? (
        <div className="px-4 py-5 text-center text-xs text-slate-500">
          Tidak ditemukan hasil untuk &ldquo;{searchQuery.trim()}&rdquo;.
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {searchResults.articles.length > 0 && (
            <div className="p-2">
              <p className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <FileText className="h-3.5 w-3.5 text-[#0F3D6E]" aria-hidden="true" />
                Artikel ({searchResults.articles.length})
              </p>
              <ul>
                {searchResults.articles.map((article) => (
                  <li key={article.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectArticle?.(article);
                        setSearchDropdownOpen(false);
                        onItemClickExtra?.();
                      }}
                      className="w-full px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
                    >
                      <p className="text-[11px] font-semibold text-[#0F3D6E]">
                        {article.category}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-900">
                        {article.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {article.author} · {article.date}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {searchResults.communities.length > 0 && (
            <div className="p-2">
              <p className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Users className="h-3.5 w-3.5 text-[#0F3D6E]" aria-hidden="true" />
                Komunitas ({searchResults.communities.length})
              </p>
              <ul>
                {searchResults.communities.map((community) => (
                  <li key={community.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCommunity?.(community);
                        setSearchDropdownOpen(false);
                        onItemClickExtra?.();
                      }}
                      className="w-full px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
                    >
                      <p className="text-[11px] font-semibold text-[#0F3D6E]">
                        {community.discipline}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-900">
                        {community.name}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {searchResults.researchers.length > 0 && (
            <div className="p-2">
              <p className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <User className="h-3.5 w-3.5 text-[#0F3D6E]" aria-hidden="true" />
                Peneliti ({searchResults.researchers.length})
              </p>
              <ul>
                {searchResults.researchers.map((researcher) => (
                  <li key={researcher.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectResearcher?.(researcher);
                        setSearchDropdownOpen(false);
                        onItemClickExtra?.();
                      }}
                      className="w-full px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
                    >
                      <p className="text-xs font-medium text-slate-900">
                        {researcher.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {researcher.affiliation} · {researcher.field}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <a
            href="#beranda"
            className="flex shrink-0 items-center gap-2.5 text-slate-900 focus:outline-none"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#0F3D6E] bg-[#0F3D6E] text-white">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="whitespace-nowrap text-base font-bold tracking-tight text-slate-900">
                IRC
              </span>
              <span className="whitespace-nowrap text-[11px] font-medium text-slate-500">
                Komunitas Riset
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-4 xl:flex"
          >
            <div className="relative shrink-0" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCommunitiesOpen((prev) => !prev)}
                aria-expanded={communitiesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 whitespace-nowrap py-1 text-[13px] font-medium transition-colors ${
                  communitiesOpen
                    ? 'text-[#0F3D6E]'
                    : 'text-slate-600 hover:text-[#0F3D6E]'
                }`}
              >
                <span>Semua Komunitas</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    communitiesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {communitiesOpen && (
                <div className="absolute left-0 top-full mt-2.5 w-80 border border-slate-200 bg-white p-2">
                  <div className="border-b border-slate-200 px-3 py-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Komunitas Disiplin Ilmu
                    </p>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {communities.map((community) => (
                      <li key={community.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCommunity?.(community);
                            setCommunitiesOpen(false);
                          }}
                          className="block w-full px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                        >
                          <p className="text-xs font-semibold text-[#0F3D6E]">
                            {community.discipline}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-slate-800">
                            {community.name}
                          </p>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-slate-200 px-3 pt-2 pb-1">
                    <a
                      href="#komunitas"
                      onClick={() => setCommunitiesOpen(false)}
                      className="block text-xs font-semibold text-[#0F3D6E] hover:underline"
                    >
                      Lihat semua komunitas riset
                    </a>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-1 text-[13px] font-medium text-slate-600 transition-colors hover:text-[#0F3D6E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div ref={searchContainerRef} className="relative hidden sm:block">
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => {
                  if (hasQuery) setSearchDropdownOpen(true);
                }}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Cari artikel atau topik..."
                aria-label="Cari artikel atau topik"
                className="w-44 border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-7 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-[#0F3D6E] focus:bg-white focus:outline-none md:w-52 xl:w-44"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </form>

            {searchDropdownOpen && hasQuery && (
              <div className="absolute right-0 top-full z-40 mt-2 w-80 sm:w-96">
                {renderSearchResultsList()}
              </div>
            )}
          </div>

          {currentUser ? (
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 px-2.5 py-1">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#0F3D6E] text-[11px] font-semibold text-white">
                  {currentUser.initials}
                </span>
                <span className="max-w-[120px] truncate text-xs font-medium text-slate-800">
                  {currentUser.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Keluar dari akun"
                title="Keluar"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth?.('register')}
                className="hidden shrink-0 whitespace-nowrap border border-slate-300 bg-white px-3 py-1.5 text-[13px] font-medium text-slate-800 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E] sm:inline-flex"
              >
                Daftar
              </button>

              <button
                type="button"
                onClick={() => onOpenAuth?.('signin')}
                className="hidden shrink-0 whitespace-nowrap border border-[#0F3D6E] bg-[#0F3D6E] px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#0B2E54] sm:inline-flex"
              >
                Masuk
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex shrink-0 items-center justify-center border border-slate-200 bg-white p-1.5 text-slate-700 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi seluler"
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 xl:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeMobileDrawer();
            }
          }}
        >
          <aside className="flex h-full w-full max-w-sm flex-col overflow-x-hidden overflow-y-auto border-l border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#0F3D6E] text-white">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold tracking-tight text-slate-900">
                  Menu Navigasi IRC
                </span>
              </div>
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Tutup menu navigasi"
                className="shrink-0 border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-5 px-4 py-4">
              <div>
                <form onSubmit={(e) => e.preventDefault()} className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchInput(e.target.value)}
                    placeholder="Cari artikel atau topik..."
                    aria-label="Cari artikel atau topik"
                    className="w-full min-w-0 border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F3D6E] focus:bg-white focus:outline-none"
                  />
                  {hasQuery && (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </form>

                {hasQuery && (
                  <div className="mt-2">
                    {renderSearchResultsList(closeMobileDrawer)}
                  </div>
                )}
              </div>

              <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-slate-100 border-y border-slate-200">
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileCommunitiesOpen((prev) => !prev)}
                    aria-expanded={mobileCommunitiesOpen}
                    className="flex w-full items-center justify-between gap-2 py-3 text-left text-sm font-semibold text-[#0F3D6E]"
                  >
                    <span>Semua Komunitas</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        mobileCommunitiesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {mobileCommunitiesOpen && (
                    <div className="mb-2 border-l-2 border-[#0F3D6E] bg-slate-50 pl-3 pr-2 py-1.5">
                      <ul className="divide-y divide-slate-200">
                        {communities.map((community) => (
                          <li key={community.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectCommunity?.(community);
                                closeMobileDrawer();
                              }}
                              className="block w-full py-2 text-left transition-colors hover:text-[#0F3D6E]"
                            >
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F3D6E]">
                                {community.discipline}
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-slate-800">
                                {community.name}
                              </p>
                            </button>
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#komunitas"
                        onClick={closeMobileDrawer}
                        className="mt-1 inline-block py-1.5 text-xs font-semibold text-[#0F3D6E] hover:underline"
                      >
                        Lihat semua komunitas riset
                      </a>
                    </div>
                  )}
                </div>

                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileDrawer}
                    className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#0F3D6E]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileDrawer();
                    onOpenSubmitPost?.();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#0F3D6E] bg-white px-4 py-2.5 text-sm font-medium text-[#0F3D6E] transition-colors hover:bg-slate-50"
                >
                  <FilePlus2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Tulisan</span>
                </button>

                {currentUser ? (
                  <div className="border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#0F3D6E] text-xs font-semibold text-white">
                        {currentUser.initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {currentUser.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {currentUser.affiliation}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onLogout?.();
                        closeMobileDrawer();
                      }}
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Keluar</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        closeMobileDrawer();
                        onOpenAuth?.('register');
                      }}
                      className="whitespace-nowrap border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#0F3D6E] hover:text-[#0F3D6E]"
                    >
                      Daftar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeMobileDrawer();
                        onOpenAuth?.('signin');
                      }}
                      className="whitespace-nowrap border border-[#0F3D6E] bg-[#0F3D6E] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B2E54]"
                    >
                      Masuk
                    </button>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
