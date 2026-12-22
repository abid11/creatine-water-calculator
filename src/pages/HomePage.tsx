import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Calculator } from '../components/Calculator';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSlot } from '../components/AdSlot';
import { Link } from '../components/Link';
import { BLOG_POSTS } from '../data/blogPosts';
import { HOME_FAQS, MYTHS_VS_FACTS, TIMING_GUIDANCE } from '../data/hydrationContent';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6 space-y-16">
      {/* Hero + Calculator */}
      <div className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium text-[#0F5C73]">
            Free client-side hydration tool · No sign-up required
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0E1A26] leading-[1.15]">
            Creatine Water Calculator
          </h1>
          <p className="text-base sm:text-lg text-[#4A5C6E] leading-relaxed max-w-2xl">
            Estimate how much water to drink with creatine based on bodyweight, daily dose, loading or maintenance phase,
            activity level, climate, workout length, and sweat rate.
          </p>
        </div>

        <Calculator onNavigate={onNavigate} />

        <div className="pt-1">
          <DisclaimerBanner />
        </div>
      </div>

      <AdSlot slotId="home-below-calculator" format="horizontal" />

      {/* Timing Guidance */}
      <section aria-labelledby="timing-heading" className="border-t border-[#DCE5EE] pt-12">
        <div className="max-w-2xl mb-8 space-y-2">
          <h2 id="timing-heading" className="text-2xl sm:text-3xl font-bold text-[#0E1A26]">
            Timing &amp; mixing guidance
          </h2>
          <p className="text-sm sm:text-base text-[#4A5C6E] leading-relaxed">
            How you take creatine is simpler than most labels imply. Focus on consistency, full dissolving, and steady fluids.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TIMING_GUIDANCE.map((item, idx) => (
            <div key={item.title} className="space-y-2">
              <p className="font-mono text-xs font-medium text-[#627D98]">0{idx + 1}</p>
              <h3 className="text-base font-semibold text-[#0E1A26]">{item.title}</h3>
              <p className="text-sm font-medium text-[#0F5C73]">{item.summary}</p>
              <p className="text-sm text-[#4A5C6E] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link
            to="/blog/best-time-to-take-creatine"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C73] hover:text-[#0B4657] hover:underline underline-offset-4"
          >
            Read the full timing guide
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section aria-labelledby="myths-heading" className="border-t border-[#DCE5EE] pt-12">
        <div className="max-w-2xl mb-8 space-y-2">
          <h2 id="myths-heading" className="text-2xl sm:text-3xl font-bold text-[#0E1A26]">
            Myths vs. facts
          </h2>
          <p className="text-sm sm:text-base text-[#4A5C6E] leading-relaxed">
            Clear answers to the most common hydration rumors around creatine monohydrate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MYTHS_VS_FACTS.map((pair) => (
            <div key={pair.myth} className="bg-white border border-[#D9E2EC] rounded-xl p-5 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#9B2C2C] mb-1">Myth</p>
                <p className="text-sm font-medium text-[#0E1A26] leading-snug">{pair.myth}</p>
              </div>
              <div className="pt-3 border-t border-[#EFF4F8]">
                <p className="text-xs font-semibold text-[#0F5C73] mb-1">Fact</p>
                <p className="text-sm text-[#4A5C6E] leading-relaxed">{pair.fact}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link
            to="/blog/creatine-hydration-myths-debunked"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C73] hover:text-[#0B4657] hover:underline underline-offset-4"
          >
            Explore all creatine hydration myths debunked
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section aria-labelledby="faq-heading" className="border-t border-[#DCE5EE] pt-12">
        <div className="max-w-2xl mb-8 space-y-2">
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold text-[#0E1A26]">
            Frequently asked questions
          </h2>
          <p className="text-sm sm:text-base text-[#4A5C6E] leading-relaxed">
            Straightforward answers covering mixing ratios, loading, total fluids, and safety.
          </p>
        </div>

        <div className="bg-white border border-[#D9E2EC] rounded-xl divide-y divide-[#E6EDF3]">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#0E1A26] hover:bg-[#F7FAFC] transition-colors cursor-pointer min-h-[52px]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4A5C6E] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0F5C73]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 text-sm text-[#4A5C6E] leading-relaxed max-w-3xl"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <AdSlot slotId="home-below-faq" format="horizontal" />

      {/* Internal Guides Library */}
      <section aria-labelledby="guides-heading" className="border-t border-[#DCE5EE] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <h2 id="guides-heading" className="text-2xl sm:text-3xl font-bold text-[#0E1A26]">
              Creatine hydration guides
            </h2>
            <p className="text-sm sm:text-base text-[#4A5C6E]">
              In-depth articles covering dosing phases, bodyweight charts, bloating fixes, and hot-weather safety.
            </p>
          </div>
          <Link
            to="/blog"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C73] hover:text-[#0B4657] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            View all 10 guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#D9E2EC] rounded-xl p-5 flex flex-col justify-between hover:border-[#0F5C73] transition-colors"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#627D98]">
                  <span>{post.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.readingTime}</span>
                </p>
                <h3 className="text-base font-semibold text-[#0E1A26] leading-snug">
                  <Link
                    to={`/blog/${post.slug}`}
                    onNavigate={onNavigate}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#4A5C6E] leading-relaxed">{post.summary}</p>
              </div>
              <div className="pt-4">
                <Link
                  to={`/blog/${post.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C73] hover:underline underline-offset-4"
                >
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
