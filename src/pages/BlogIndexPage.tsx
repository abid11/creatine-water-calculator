import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { Link } from '../components/Link';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredPosts = useMemo(
    () =>
      selectedCategory === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#0F5C73]">10 practical guides</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A26]">
          Creatine Hydration Guides
        </h1>
        <p className="text-base text-[#4A5C6E] leading-relaxed">
          Clear, research-aligned articles covering mixing ratios, loading week hydration, bodyweight charts, timing,
          bloating fixes, and training in hot weather.
        </p>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="group"
        aria-label="Filter guides by topic"
        className="flex flex-wrap gap-1.5 border-b border-[#DCE5EE] pb-4"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                active
                  ? 'bg-[#0F5C73] text-white'
                  : 'bg-[#EFF4F8] text-[#334E68] hover:text-[#0E1A26] hover:bg-[#DCE5EE]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="bg-white border border-[#D9E2EC] rounded-xl p-6 flex flex-col justify-between hover:border-[#0F5C73] transition-colors"
          >
            <div className="space-y-2.5">
              <p className="text-xs text-[#627D98]">
                <span>{post.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{post.readingTime}</span>
                <span aria-hidden="true"> · </span>
                <span>Updated {post.updatedDate}</span>
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-[#0E1A26] leading-snug">
                <Link
                  to={`/blog/${post.slug}`}
                  onNavigate={onNavigate}
                  className="hover:text-[#0F5C73] transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-[#4A5C6E] leading-relaxed">{post.description}</p>
            </div>
            <div className="pt-5">
              <Link
                to={`/blog/${post.slug}`}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C73] hover:underline underline-offset-4"
              >
                Read article
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="pt-4">
        <DisclaimerBanner />
      </div>
    </div>
  );
};
