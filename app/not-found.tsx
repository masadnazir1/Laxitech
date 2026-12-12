import type { Metadata } from 'next';
import { PageIntro, SiteButton } from '@/components/site/Primitives';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return <div className="site-not-found"><PageIntro lines={['Page not found.']} description="We couldn’t find that page. Go home or view our engineering services." action="Back to home" href="/"><SiteButton href="/services" secondary>View engineering services</SiteButton></PageIntro></div>;
}
