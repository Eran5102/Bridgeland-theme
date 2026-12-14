import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { company } from '@/data/company';
import {
  founderArticles,
  getFounderArticle,
  FOUNDER_ARTICLES_DATE,
  FOUNDER_ARTICLES_ISO_DATE,
  type Block,
  type Rich,
} from '@/data/insights/founder-409a';

const BASE_URL = 'https://www.bridgeland-advisors.com';

/* --------------------------------------------------------------------------
   Metadata helper: unique title, description and canonical URL per article
   -------------------------------------------------------------------------- */
export function founderArticleMetadata(slug: string): Metadata {
  const a = getFounderArticle(slug);
  const url = `${BASE_URL}/insights/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    openGraph: {
      title: `${a.title} | Bridgeland Advisors`,
      description: a.description,
      type: 'article',
      url,
      publishedTime: FOUNDER_ARTICLES_ISO_DATE,
      authors: ['Eran Ben-Avi'],
    },
    alternates: { canonical: url },
  };
}

/* --------------------------------------------------------------------------
   Inline text: bold runs and links (internal links use next/link)
   -------------------------------------------------------------------------- */
function RichText({ segments }: { segments: Rich }) {
  return (
    <>
      {segments.map((s, i) => {
        const text = s.b ? <strong className="font-semibold text-gray-900">{s.t}</strong> : s.t;
        if (!s.h) return <span key={i}>{text}</span>;
        const cls = 'font-medium text-maroon underline decoration-maroon/30 underline-offset-2 hover:decoration-maroon';
        if (s.h.startsWith('/')) {
          return (
            <Link key={i} href={s.h} className={cls}>
              {text}
            </Link>
          );
        }
        return (
          <a key={i} href={s.h} target="_blank" rel="noopener noreferrer" className={cls}>
            {text}
          </a>
        );
      })}
    </>
  );
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.k) {
    case 'h':
      return (
        <h2 className="mt-12 mb-4 font-heading text-2xl font-bold text-gray-900 md:text-3xl">
          {block.c}
        </h2>
      );
    case 'p':
      return (
        <p className="mb-5 text-lg leading-relaxed text-gray-700">
          <RichText segments={block.c} />
        </p>
      );
    case 'ul':
      return (
        <ul className="mb-6 space-y-3 text-lg leading-relaxed text-gray-700">
          {block.c.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-maroon" />
              <span>
                <RichText segments={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mb-6 space-y-4 text-lg leading-relaxed text-gray-700">
          {block.c.map((item, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-maroon/10 text-sm font-bold text-maroon">
                {i + 1}
              </span>
              <span>
                <RichText segments={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case 'table': {
      const [head, ...rows] = block.c;
      return (
        <div className="my-8 overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-base">
            <thead className="bg-maroon text-white">
              <tr>
                {head.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-semibold text-gray-900' : ''} ${j === r.length - 1 ? 'whitespace-nowrap' : ''}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

/* --------------------------------------------------------------------------
   Page body
   -------------------------------------------------------------------------- */
export default function FounderArticle({ slug }: { slug: string }) {
  const a = getFounderArticle(slug);
  const url = `${BASE_URL}/insights/${a.slug}`;
  const related = founderArticles.filter((r) => r.slug !== a.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    author: { '@type': 'Person', name: 'Eran Ben Avi' },
    datePublished: FOUNDER_ARTICLES_ISO_DATE,
    dateModified: FOUNDER_ARTICLES_ISO_DATE,
    description: a.description,
    publisher: {
      '@type': 'Organization',
      name: 'Bridgeland Advisors',
      url: BASE_URL,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <>
      <JsonLd schema={articleSchema} />

      {/* ---- Hero ---- */}
      <section className="relative bg-gradient-to-br from-maroon to-maroon-dark py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white font-medium truncate">{a.short}</li>
            </ol>
          </nav>

          <div className="text-center text-white">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-gray-900">
                New
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                409A
              </span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-gold md:text-4xl lg:text-5xl">
              {a.title}
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">Eran Ben-Avi</p>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {FOUNDER_ARTICLES_DATE}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {a.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Article Content ---- */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <article>
            <p className="mb-8 text-xl leading-relaxed text-gray-600">
              <RichText segments={a.lead} />
            </p>
            {a.body.map((b, i) => (
              <ArticleBlock key={i} block={b} />
            ))}
          </article>

          {/* ---- CTA ---- */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-8">
            <h2 className="font-heading text-xl font-bold text-gray-900">{a.cta.heading}</h2>
            <p className="mt-2 text-gray-600">
              <RichText segments={a.cta.text} />
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={company.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 font-semibold text-white transition hover:bg-maroon-dark"
              >
                Book a free 30-minute call
              </a>
              <Link
                href="/409a-valuation"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:border-maroon hover:text-maroon"
              >
                See 409A pricing
              </Link>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-lg px-2 py-2.5 font-semibold text-gray-500 transition hover:text-maroon"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Insights
              </Link>
            </div>
          </div>

          {a.sources.length > 0 && (
            <div className="mt-8 text-sm text-gray-500">
              {a.sources.map((s, i) => (
                <p key={i}>
                  <RichText segments={s} />
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---- Related Articles ---- */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900">More 409A Guides for Founders</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/insights/${r.slug}`}
                className="group rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <h3 className="font-heading text-base font-bold text-gray-900 group-hover:text-maroon transition-colors">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{r.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
