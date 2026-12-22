import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { BlogPost } from '../data/blogTypes';
import { BLOG_POSTS } from '../data/blogPosts';
import { Link } from '../components/Link';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSlot } from '../components/AdSlot';

interface BlogPostPageProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onNavigate }) => {
  const related = post.relatedSlugs
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#627D98] flex flex-wrap items-center gap-1.5">
        <Link to="/" onNavigate={onNavigate} className="hover:text-[#0F5C73]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" onNavigate={onNavigate} className="hover:text-[#0F5C73]">
          Guides
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#334E68] truncate max-w-[240px] sm:max-w-none">{post.title}</span>
      </nav>

      {/* Header */}
      <header className="space-y-4 pb-6 border-b border-[#DCE5EE]">
        <p className="text-xs font-medium text-[#627D98]">
          <span className="text-[#0F5C73]">{post.category}</span>
          <span aria-hidden="true"> · </span>
          <span>{post.readingTime}</span>
          <span aria-hidden="true"> · </span>
          <span>Updated {post.updatedDate}</span>
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A26] leading-tight">
          {post.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4A5C6E] leading-relaxed">{post.description}</p>
      </header>

      {/* Key Takeaways */}
      <section aria-label="Key takeaways" className="bg-white border border-[#D9E2EC] rounded-xl p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-[#0E1A26] mb-3">Key takeaways</h2>
        <ul className="space-y-2 text-sm text-[#334E68] leading-relaxed list-disc pl-5">
          {post.keyTakeaways.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <AdSlot slotId={`post-top-${post.slug}`} format="horizontal" />

      {/* Article Body */}
      <div className="space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0E1A26] leading-snug">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-base text-[#243B53] leading-[1.75]">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2 text-base text-[#243B53] leading-relaxed list-disc pl-5">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="overflow-x-auto bg-white border border-[#D9E2EC] rounded-xl">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#D9E2EC] bg-[#F7FAFC]">
                      {section.table.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold text-[#0E1A26] whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFF4F8]">
                    {section.table.rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`px-4 py-3 text-[#334E68] ${cellIdx > 0 ? 'tabular-nums' : 'font-medium text-[#0E1A26]'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* CTA back to Calculator */}
      <section className="bg-white border border-[#D9E2EC] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#0E1A26]">Estimate your own daily water target</h2>
          <p className="text-sm text-[#4A5C6E]">
            Plug in your bodyweight, dose, climate, and workout duration for an instant breakdown and schedule.
          </p>
        </div>
        <Link
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          Open calculator
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </section>

      <DisclaimerBanner />

      <AdSlot slotId={`post-bottom-${post.slug}`} format="horizontal" />

      {/* Related Guides */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="pt-6 border-t border-[#DCE5EE] space-y-5">
          <h2 id="related-heading" className="text-lg font-bold text-[#0E1A26]">
            Related guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <div key={item.slug} className="bg-white border border-[#D9E2EC] rounded-xl p-4 space-y-2">
                <p className="text-xs text-[#627D98]">{item.readingTime}</p>
                <h3 className="text-sm font-semibold text-[#0E1A26] leading-snug">
                  <Link
                    to={`/blog/${item.slug}`}
                    onNavigate={onNavigate}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="pt-4">
        <Link
          to="/blog"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5C6E] hover:text-[#0F5C73]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to all guides
        </Link>
      </div>
    </article>
  );
};
