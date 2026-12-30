import type { Metadata } from 'next';

const ALL_PAGES = ['molavi', 'golshahr', 'bakery', 'shahrak-issar', 'amin', 'khayyam'];

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return {
    title: `املاک ${params.slug} در ارومیه | املاک ۳۶۵`,
    description: 'اطلاعات و خدمات مشاوره املاک در مناطق مختلف ارومیه. برای دریافت اطلاعات به‌روز درباره فایل‌های موجود با املاک ۳۶۵ تماس بگیرید.',
    alternates: { canonical: `https://www.amlak365.ir/urmia-realestate/${params.slug}/` },
    robots: { index: false, follow: true },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const pageName = params.slug;
  return (
    <div style={{ padding: '40px', direction: 'rtl', minHeight: '80vh', color: 'black' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
        املاک {pageName} در ارومیه
      </h1>
      <p>برای دریافت اطلاعات و فایل‌های موجود در این محدوده، با املاک ۳۶۵ تماس بگیرید.</p>
    </div>
  );
}
