import { useEffect, useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import ArticleModal from './components/ArticleModal';
import AuthModal from './components/AuthModal';
import CommunityCard from './components/CommunityCard';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import ResearcherCard from './components/ResearcherCard';
import SubmitPostModal from './components/SubmitPostModal';
import {
  categories,
  communities,
  demoResearcherUser,
  footerData,
  heroData,
  navLinks,
  posts,
  researchers,
  trendingPosts,
} from './data/mockData';

function toggleItem(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

function matchesSearchQuery(post, query) {
  if (!query) return true;
  return (
    post.title.toLowerCase().includes(query) ||
    post.excerpt.toLowerCase().includes(query) ||
    post.author.toLowerCase().includes(query) ||
    post.category.toLowerCase().includes(query) ||
    (post.journal && post.journal.toLowerCase().includes(query))
  );
}

function appendCommentToList(list, articleId, comment) {
  return list.map((item) => {
    if (item.id !== articleId) return item;
    const nextComments = [...(item.comments || []), comment];
    return {
      ...item,
      comments: nextComments,
      commentsCount: nextComments.length,
    };
  });
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [trendingCategory, setTrendingCategory] = useState(categories[0]);
  const [latestCategory, setLatestCategory] = useState(categories[0]);

  const [latestPostsList, setLatestPostsList] = useState(posts);
  const [trendingPostsList, setTrendingPostsList] = useState(trendingPosts);
  const [featuredArticle, setFeaturedArticle] = useState(heroData.featuredArticle);

  const [followedIds, setFollowedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [likedIds, setLikedIds] = useState([]);
  const [joinedCommunityIds, setJoinedCommunityIds] = useState([]);

  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'signin' });
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  const [highlightedResearcherId, setHighlightedResearcherId] = useState(null);
  const [highlightedCommunityId, setHighlightedCommunityId] = useState(null);

  useEffect(() => {
    if (!highlightedResearcherId) return undefined;
    const timer = setTimeout(() => setHighlightedResearcherId(null), 3000);
    return () => clearTimeout(timer);
  }, [highlightedResearcherId]);

  useEffect(() => {
    if (!highlightedCommunityId) return undefined;
    const timer = setTimeout(() => setHighlightedCommunityId(null), 3000);
    return () => clearTimeout(timer);
  }, [highlightedCommunityId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const allArticles = useMemo(
    () => [featuredArticle, ...trendingPostsList, ...latestPostsList],
    [featuredArticle, trendingPostsList, latestPostsList]
  );

  const selectedArticle = useMemo(
    () => allArticles.find((item) => item.id === selectedArticleId) || null,
    [allArticles, selectedArticleId]
  );

  const searchResults = useMemo(() => {
    if (!normalizedQuery) {
      return { articles: [], communities: [], researchers: [] };
    }

    const seenIds = new Set();
    const matchedArticles = allArticles.filter((article) => {
      if (seenIds.has(article.id)) return false;
      seenIds.add(article.id);
      return matchesSearchQuery(article, normalizedQuery);
    });

    const matchedCommunities = communities.filter(
      (community) =>
        community.name.toLowerCase().includes(normalizedQuery) ||
        community.discipline.toLowerCase().includes(normalizedQuery) ||
        community.description.toLowerCase().includes(normalizedQuery)
    );

    const matchedResearchers = researchers.filter(
      (researcher) =>
        researcher.name.toLowerCase().includes(normalizedQuery) ||
        researcher.affiliation.toLowerCase().includes(normalizedQuery) ||
        researcher.field.toLowerCase().includes(normalizedQuery) ||
        researcher.role.toLowerCase().includes(normalizedQuery)
    );

    return {
      articles: matchedArticles.slice(0, 5),
      communities: matchedCommunities.slice(0, 4),
      researchers: matchedResearchers.slice(0, 4),
    };
  }, [allArticles, normalizedQuery]);

  const filteredTrendingPosts = useMemo(() => {
    return trendingPostsList.filter((post) => {
      const matchesCategory =
        trendingCategory === 'Semua Topik' || post.category === trendingCategory;
      return matchesCategory && matchesSearchQuery(post, normalizedQuery);
    });
  }, [trendingPostsList, normalizedQuery, trendingCategory]);

  const filteredLatestPosts = useMemo(() => {
    return latestPostsList.filter((post) => {
      const matchesCategory =
        latestCategory === 'Semua Topik' || post.category === latestCategory;
      return matchesCategory && matchesSearchQuery(post, normalizedQuery);
    });
  }, [latestPostsList, normalizedQuery, latestCategory]);

  const scrollToElement = (elementId) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSelectCommunity = (community) => {
    setHighlightedCommunityId(community.id);
    scrollToElement(community.id);
  };

  const handleSelectResearcher = (researcher) => {
    setHighlightedResearcherId(researcher.id);
    scrollToElement(researcher.id);
  };

  const handleAuthorClick = (authorName) => {
    const match = researchers.find(
      (r) => r.name.toLowerCase() === authorName.toLowerCase()
    );
    setSelectedArticleId(null);
    if (match) {
      setHighlightedResearcherId(match.id);
      scrollToElement(match.id);
    } else {
      scrollToElement('peneliti');
    }
  };

  const handleAddComment = (articleId, newComment) => {
    if (featuredArticle.id === articleId) {
      setFeaturedArticle((prev) => {
        const nextComments = [...(prev.comments || []), newComment];
        return {
          ...prev,
          comments: nextComments,
          commentsCount: nextComments.length,
        };
      });
      return;
    }

    setTrendingPostsList((prev) =>
      appendCommentToList(prev, articleId, newComment)
    );
    setLatestPostsList((prev) =>
      appendCommentToList(prev, articleId, newComment)
    );
  };

  const handleSubmitPost = (newPost) => {
    setLatestPostsList((prev) => [newPost, ...prev]);
    setLatestCategory('Semua Topik');
    setSearchQuery('');
    scrollToElement('artikel');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        navLinks={navLinks}
        communities={communities}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
        searchResults={searchResults}
        onSelectArticle={(article) => setSelectedArticleId(article.id)}
        onSelectCommunity={handleSelectCommunity}
        onSelectResearcher={handleSelectResearcher}
        currentUser={currentUser}
        onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
        onLogout={() => setCurrentUser(null)}
        onOpenSubmitPost={() => setSubmitModalOpen(true)}
      />

      <main>
        <HeroSection
          data={{ ...heroData, featuredArticle }}
          onSelectArticle={(article) => setSelectedArticleId(article.id)}
          onOpenSubmitPost={() => setSubmitModalOpen(true)}
        />

        <section id="trending" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Sedang Banyak Dibaca
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                  Currently Trending
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter kategori Currently Trending"
              >
                {categories.map((category) => {
                  const isActive = trendingCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTrendingCategory(category)}
                      className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredTrendingPosts.length > 0 ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredTrendingPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    isBookmarked={bookmarkedIds.includes(post.id)}
                    isLiked={likedIds.includes(post.id)}
                    onToggleBookmark={(id) =>
                      setBookmarkedIds((prev) => toggleItem(prev, id))
                    }
                    onSelectArticle={(article) => setSelectedArticleId(article.id)}
                    onAuthorClick={handleAuthorClick}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6 border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                Belum ada tulisan populer yang cocok dengan kategori atau kata kunci pencarian.
              </div>
            )}
          </div>
        </section>

        <section id="artikel" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                  Publikasi &amp; Diskusi
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                  Latest Posts
                </h2>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span>
                  Menampilkan {filteredLatestPosts.length} dari {latestPostsList.length} tulisan
                </span>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="font-medium text-[#0F3D6E] hover:underline"
                  >
                    Atur ulang pencarian
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter kategori Latest Posts"
            >
              {categories.map((category) => {
                const isActive = latestCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setLatestCategory(category)}
                    className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredLatestPosts.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredLatestPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isBookmarked={bookmarkedIds.includes(post.id)}
                  isLiked={likedIds.includes(post.id)}
                  onToggleBookmark={(id) =>
                    setBookmarkedIds((prev) => toggleItem(prev, id))
                  }
                  onSelectArticle={(article) => setSelectedArticleId(article.id)}
                  onAuthorClick={handleAuthorClick}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
              Tidak ada tulisan terbaru yang sesuai dengan kategori atau kata kunci pencarian Anda.
            </div>
          )}
        </section>

        <section id="peneliti" className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                  Jejaring Peneliti Global
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                  Connect with the global research community
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Mengikuti {followedIds.length} peneliti
              </p>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {researchers.map((researcher) => (
                <ResearcherCard
                  key={researcher.id}
                  researcher={researcher}
                  isFollowing={followedIds.includes(researcher.id)}
                  isHighlighted={highlightedResearcherId === researcher.id}
                  onToggleFollow={(id) =>
                    setFollowedIds((prev) => toggleItem(prev, id))
                  }
                />
              ))}
            </div>
          </div>
        </section>

        <section id="komunitas" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D6E]">
                Jaringan Disiplin Ilmu
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                Direktori Komunitas Riset
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              {communities.length} komunitas aktif
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {communities.map((community) => (
              <CommunityCard
                key={community.id}
                community={community}
                isJoined={joinedCommunityIds.includes(community.id)}
                isHighlighted={highlightedCommunityId === community.id}
                onToggleJoin={(id) =>
                  setJoinedCommunityIds((prev) => toggleItem(prev, id))
                }
              />
            ))}
          </div>
        </section>
      </main>

      <Footer data={footerData} />

      {selectedArticle && (
        <ArticleModal
          key={selectedArticle.id}
          article={selectedArticle}
          currentUser={currentUser}
          isLiked={likedIds.includes(selectedArticle.id)}
          isBookmarked={bookmarkedIds.includes(selectedArticle.id)}
          onClose={() => setSelectedArticleId(null)}
          onToggleLike={(id) => setLikedIds((prev) => toggleItem(prev, id))}
          onToggleBookmark={(id) =>
            setBookmarkedIds((prev) => toggleItem(prev, id))
          }
          onAddComment={handleAddComment}
          onAuthorClick={handleAuthorClick}
        />
      )}

      {authModal.isOpen && (
        <AuthModal
          key={authModal.mode}
          isOpen={authModal.isOpen}
          initialMode={authModal.mode}
          onClose={() => setAuthModal((prev) => ({ ...prev, isOpen: false }))}
          onAuthenticate={(user) => setCurrentUser(user)}
        />
      )}

      {submitModalOpen && (
        <SubmitPostModal
          isOpen={submitModalOpen}
          currentUser={currentUser}
          communities={communities}
          onClose={() => setSubmitModalOpen(false)}
          onSubmitPost={handleSubmitPost}
          onOpenAuth={() => {
            setSubmitModalOpen(false);
            setAuthModal({ isOpen: true, mode: 'signin' });
          }}
          onUseDemoUser={() => setCurrentUser(demoResearcherUser)}
        />
      )}
    </div>
  );
}
