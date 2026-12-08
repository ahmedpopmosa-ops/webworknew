import { useParams } from 'react-router-dom';
import { useSiteData } from '../lib/siteData.tsx';
import { getLanding } from '../lib/content.ts';
import { safeDecode } from '../lib/seo.ts';
import ServiceTemplate from '../components/ServiceTemplate.tsx';
import NotFound from './NotFound.tsx';

// Arabic landing pages such as /ar/تصميم-مواقع-القاهرة. Copy is edited in Admin → Services.
// Until the intro paragraph is written, the page is served with noindex and left out of the sitemap.
export default function LandingPage() {
  const { landing } = useParams<{ landing: string }>();
  const data = useSiteData();
  const page = landing ? getLanding(data, safeDecode(landing)) : null;
  if (!page) return <NotFound />;
  return <ServiceTemplate service={page} />;
}
