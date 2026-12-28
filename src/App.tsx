import { useCallback, useEffect, useMemo, useState } from 'react';
import { Layout } from './components/Layout';
import { CookieBanner, type ConsentChoice } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BLOG_POSTS, getPostBySlug } from './data/blogPosts';
import { HOME_FAQS } from './data/hydrationContent';
import { SITE_NAME, SITE_URL, applyRouteMeta, type RouteMeta } from './lib/seo';

const CONSENT_STORAGE_KEY = 'cwc_cookie_consent_v1';

function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  if (withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '') || '/';
}

function readStoredConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

function buildRouteMeta(path: string): RouteMeta {
  if (path === '/') {
    return {
      title: 'Creatine Water Calculator — How Much Water With Creatine?',
      description:
        'Calculate your estimated daily water intake with creatine based on bodyweight, dose, loading or maintenance phase, activity, heat, workout duration, and sweat level.',
      path: '/',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          applicationCategory: 'HealthApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          description:
            'Free client-side calculator estimating daily fluid intake with creatine by bodyweight, dose, loading or maintenance phase, activity, heat, workout duration, and sweat level.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (path === '/blog') {
    return {
      title: 'Creatine Hydration Guides & Articles | Creatine Water Calculator',
      description:
        'Read 10 practical, evidence-aligned guides on how much water to drink with creatine, loading week hydration, 3 g vs 5 g dosing, timing, bloating fixes, and bodyweight charts.',
      path: '/blog',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Creatine Hydration Guides',
          url: `${SITE_URL}/blog`,
          hasPart: BLOG_POSTS.map((post) => ({
            '@type': 'Article',
            headline: post.title,
            url: `${SITE_URL}/blog/${post.slug}`,
          })),
        },
      ],
    };
  }

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const post = getPostBySlug(slug);
    if (post) {
      return {
        title: `${post.metaTitle} | Creatine Water Calculator`,
        description: post.description,
        path: `/blog/${post.slug}`,
        ogType: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.description,
            datePublished: post.publishedDate,
            dateModified: post.updatedDate,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `${SITE_URL}/blog/${post.slug}`,
            },
            author: {
              '@type': 'Organization',
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${SITE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Guides',
                item: `${SITE_URL}/blog`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: post.title,
                item: `${SITE_URL}/blog/${post.slug}`,
              },
            ],
          },
        ],
      };
    }
  }

  if (path === '/about') {
    return {
      title: 'About & Methodology | Creatine Water Calculator',
      description:
        'Learn how Creatine Water Calculator estimates daily hydration, the exact formula and adjustments used, editorial standards, and our educational disclaimer.',
      path: '/about',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Creatine Water Calculator',
          url: `${SITE_URL}/about`,
        },
      ],
    };
  }

  if (path === '/privacy') {
    return {
      title: 'Privacy Policy | Creatine Water Calculator',
      description:
        'Privacy details for Creatine Water Calculator: client-side only calculations, localStorage cookie consent, and future Google AdSense disclosure.',
      path: '/privacy',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy',
          url: `${SITE_URL}/privacy`,
        },
      ],
    };
  }

  if (path === '/contact') {
    return {
      title: 'Contact | Creatine Water Calculator',
      description:
        'Contact Creatine Water Calculator for formula questions, guide corrections, accessibility feedback, or general inquiries via email.',
      path: '/contact',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Creatine Water Calculator',
          url: `${SITE_URL}/contact`,
        },
      ],
    };
  }

  return {
    title: 'Page Not Found | Creatine Water Calculator',
    description: 'The requested page could not be found on Creatine Water Calculator.',
    path,
    robots: 'noindex, nofollow',
  };
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')));
  const [consent, setConsent] = useState<ConsentChoice | null>(() => readStoredConsent());
  const [showConsentBanner, setShowConsentBanner] = useState<boolean>(() => readStoredConsent() === null);

  const navigate = useCallback((nextRawPath: string) => {
    const nextPath = normalizePath(nextRawPath);
    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const routeMeta = useMemo(() => buildRouteMeta(currentPath), [currentPath]);

  useEffect(() => {
    applyRouteMeta(routeMeta);
  }, [routeMeta]);

  const handleConsentChoice = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setConsent(choice);
    setShowConsentBanner(false);
  };

  const handleResetCookies = () => {
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setConsent(null);
    setShowConsentBanner(true);
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogIndexPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const post = getPostBySlug(slug);
      if (post) {
        return <BlogPostPage post={post} onNavigate={navigate} />;
      }
      return <NotFoundPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} onResetCookies={handleResetCookies} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <>
      <Layout currentPath={currentPath} onNavigate={navigate} onResetCookies={handleResetCookies}>
        {renderPage()}
      </Layout>
      <CookieBanner
        visible={showConsentBanner && consent === null}
        onChoose={handleConsentChoice}
        onNavigate={navigate}
      />
    </>
  );
}
