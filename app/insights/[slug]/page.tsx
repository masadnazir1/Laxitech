import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '@/data/insights';
import { ENGINEERING_SERVICES } from '@/data/laxitechSite';
import { PageIntro, PageClose } from '@/components/site/Primitives';
import { siteMetadata } from '@/lib/siteMetadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { getInsightArticleSchema } from '@/lib/schema';

export function generateStaticParams() { return INSIGHTS.map(({ slug }) => ({ slug })); }
const INSIGHT_SEO: Record<string, { title: string; description: string }> = {
  'choosing-a-vps': {
    title: 'How to Choose the Right VPS for Your Workload',
    description: 'A guide to sizing CPU, RAM, storage and bandwidth before you choose a server.',
  },
  'planning-a-cloud-migration': {
    title: 'A Step-by-Step Cloud Migration Plan',
    description: 'A practical plan for a cloud migration: dependency mapping, recovery and validation, and a rollback path.',
  },
  'business-email-authentication': {
    title: 'Configuring SPF, DKIM & DMARC for Email Trust',
    description: 'What SPF, DKIM and DMARC do for a business domain, and how to configure them.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);
  const seo = INSIGHT_SEO[slug];
  if (!article) return { title: 'Guide not found' };
  return siteMetadata(
    seo?.title || article.title,
    seo?.description || article.description,
    `/insights/${slug}`,
    { type: 'article' }
  );
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Insights', item: '/insights' },
    { name: article.title, item: `/insights/${slug}` },
  ];

  const relatedService = ENGINEERING_SERVICES.find(
    (item) => item.slug === article.relatedService || item.kind === article.relatedService
  );

  return (
    <>
      <JsonLd data={getInsightArticleSchema(article)} />
      <PageIntro
        breadcrumbs={breadcrumbs}
        lines={article.headline}
        description={article.description}
      />
      <article className="site-container site-article-layout">
        <aside>
          <Link href="/insights">
            <ArrowLeft />View all insights
          </Link>
          <span>{article.category}</span>
          <nav aria-label="Article contents">
            {article.sections.map((section, index) => (
              <a href={`#section-${index}`} key={section.title}>
                {section.title}
              </a>
            ))}
          </nav>
          {relatedService && (
            <div className="pt-6 border-t border-line-strong mt-6 text-sm">
              <span className="block text-xs uppercase tracking-wider text-fg-muted mb-2">Service</span>
              <Link
                href={`/services/${relatedService.slug}`}
                className="group flex items-center justify-between text-fg font-medium hover:text-accent transition-colors"
              >
                <span>{relatedService.name}</span>
                <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          )}
        </aside>
        <div className="site-article-body">
          {article.sections.map((section, index) => (
            <section id={`section-${index}`} key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          {relatedService && (
            <section className="pt-8 border-t border-line-strong mt-12">
              <h2 className="text-xl font-medium">Related service</h2>
              <p className="mt-3 text-fg-muted">
                Read more about how we approach {relatedService.name} in production.
              </p>
              <div className="mt-4">
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="inline-flex items-center gap-2 text-fg font-medium underline underline-offset-4 hover:text-accent transition-colors"
                >
                  <span>{relatedService.name}</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </section>
          )}
        </div>
      </article>
      <PageClose service={article.relatedService} title="Talk through your project." />
    </>
  );
}
