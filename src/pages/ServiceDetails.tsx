import { useParams } from 'react-router-dom';
import { useSiteData } from '../lib/siteData.tsx';
import { getService } from '../lib/content.ts';
import ServiceTemplate from '../components/ServiceTemplate.tsx';
import NotFound from './NotFound.tsx';

// Head tags and JSON-LD (Service, FAQPage, BreadcrumbList) are rendered on the server from src/lib/seo.ts.
export default function ServiceDetails() {
  const { id } = useParams<{ id: string }>();
  const data = useSiteData();
  const service = id ? getService(data, id) : null;
  if (!service) return <NotFound />;
  return <ServiceTemplate service={service} />;
}
