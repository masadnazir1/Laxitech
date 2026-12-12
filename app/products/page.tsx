import { PageIntro, PageClose } from '@/components/site/Primitives';
import { ProductShowcase } from '@/components/site/ProductPreviews';
import { siteMetadata } from '@/lib/siteMetadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { getProductsCollectionSchema } from '@/lib/schema';

export const metadata = siteMetadata(
  'Cloud Products | VPS, Business Email & API',
  'Pakistan-hosted VPS, GXMail business email and the GXNotify notification API, built and supported by the Laxitech engineering team.',
  '/products'
);

export default function ProductsPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Products', item: '/products' },
  ];

  return (
    <>
      <JsonLd data={getProductsCollectionSchema()} />
      <PageIntro
        breadcrumbs={breadcrumbs}
        lines={['Three products.', 'Built and supported', 'by our team.']}
        description="Infrastructure, business email and notification tools for the systems your team uses every day, with the engineering team behind them."
      />
      <ProductShowcase />
      <PageClose
        title="Need something more specific?"
        description="We can help with a custom infrastructure configuration or an engineering engagement around your business."
      />
    </>
  );
}
