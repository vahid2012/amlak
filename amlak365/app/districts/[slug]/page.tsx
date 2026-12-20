
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Phone,
  MapPin,
  ArrowLeft,
  Building2,
  Home,
  ClipboardCheck,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

import type { Metadata } from 'next';

import { districts, getDistrict } from '@/lib/districts';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DistrictCard } from '@/components/DistrictCard';

export const dynamicParams = false;

export function generateStaticParams() {
  return districts.map((d) => ({
    slug: d.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const district = getDistrict(params.slug);

  if (!district) return {};

  return buildMetadata({
    title: district.metaTitle,
    description: district.metaDescription,
    path: `/districts/${district.slug}/`,
    image: district.image,
  });
}

export default function DistrictPage({
  params,
}: {
  params: { slug: string };
}) {
  const district = getDistrict(params.slug);

  if (!district) notFound();

  const nearby = district.nearbySlugs
    .map((slug) => getDistrict(slug))
    .filter(Boolean) as typeof districts;

  const name = district.name;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'خانه',
        item: `${site.domain}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'مناطق ارومیه',
        item: `${site.domain}/districts/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name,
        item: `${site.domain}/districts/${district.slug}/`,
      },
    ],
  };

  const propertyTypes = [
    'آپارتمان مسکونی',
    'خانه و واحد مسکونی',
    'ملک مناسب سرمایه‌گذاری',
    'واحدهای قابل اجاره',
  ];

  return (
    <div className="container-page py-10 sm:py-14">

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Breadcrumb */}
      <Breadcrumbs
        items={[
          { label: 'خانه', href: '/' },
          { label: 'مناطق ارومیه', href: '/districts/' },
          { label: name },
        ]}
      />

      <article>

        {/* Hero */}
        <header className="mb-9 max-w-4xl">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm text-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            راهنمای بازار املاک ارومیه
          </div>

          <h1 className="mb-5 text-3xl font-extrabold leading-relaxed text-primary sm:text-4xl">
            {district.h1}
          </h1>

          <p className="text-base leading-9 text-muted-foreground sm:text-lg">
            {district.intro}
          </p>

        </header>

        {/* Main Image */}
        <figure className="relative mb-10 aspect-video overflow-hidden rounded-2xl bg-muted">

          <Image
            src={district.image}
            alt={`راهنمای خرید، فروش و اجاره ملک در ${name} ارومیه`}
            width={1200}
            height={675}
            sizes="(max-width: 768px) 100vw, 1200px"
            priority
            className="h-full w-full object-cover"
          />

        </figure>

        {/* Main Content */}
        <div className="prose-fa max-w-4xl">
          <div
            dangerouslySetInnerHTML={{
              __html: district.body,
            }}
          />
        </div>

        {/* Highlights */}
        {district.highlights.length > 0 && (
          <section className="my-10" aria-labelledby="features-title">

            <h2
              id="features-title"
              className="mb-5 text-xl font-bold text-primary"
            >
              ویژگی‌های منطقه {name}
            </h2>

            <div className="flex flex-wrap gap-3">

              {district.highlights.map((highlight, index) => (
                <span
                  key={index}
                  className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-medium text-foreground"
                >
                  {highlight}
                </span>
              ))}

            </div>
          </section>
        )}

        {/* Property Guide */}
        <section className="my-12 rounded-2xl border bg-card p-6 sm:p-8">

          <h2 className="mb-5 text-2xl font-bold leading-relaxed text-primary">
            راهنمای خرید و فروش ملک در {name} ارومیه
          </h2>

          <p className="mb-5 leading-9 text-muted-foreground">
            برای انتخاب ملک در {name} ارومیه، بهتر است ابتدا
            هدف خود از خرید یا اجاره را مشخص کنید. خرید برای
            سکونت شخصی، سرمایه‌گذاری، اجاره‌داری و فعالیت تجاری
            می‌تواند معیارهای متفاوتی داشته باشد.
          </p>

          <p className="mb-5 leading-9 text-muted-foreground">
            پیش از تصمیم‌گیری، قیمت پیشنهادی را با املاک مشابه
            در همان محدوده مقایسه کنید. متراژ، سن ساختمان،
            طبقه، امکانات، وضعیت پارکینگ و انباری، کیفیت ساخت
            و شرایط دسترسی از عواملی هستند که باید بررسی شوند.
          </p>

          <p className="leading-9 text-muted-foreground">
            اطلاعات اختصاصی این صفحه و ویژگی‌های ثبت‌شده منطقه
            {` ${name} `}
            می‌تواند نقطه شروع مناسبی برای شناخت محدوده باشد؛
            با این حال برای ارزیابی نهایی، بازدید حضوری و
            بررسی مدارک هر ملک ضروری است.
          </p>

        </section>

        {/* Property Types */}
        <section className="my-12" aria-labelledby="property-types-title">

          <h2
            id="property-types-title"
            className="mb-6 text-2xl font-bold text-primary"
          >
            چه نوع ملکی در {name} بررسی کنیم؟
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            {propertyTypes.map((type, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-xl border bg-card p-5"
              >
                <Building2 className="mt-1 h-6 w-6 shrink-0 text-accent" />

                <div>
                  <h3 className="mb-2 font-bold text-foreground">
                    {type}
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    هنگام بررسی این نوع ملک در {name}،
                    قیمت، موقعیت، وضعیت سند و امکانات
                    ساختمان را با نیاز خود مقایسه کنید.
                  </p>
                </div>
              </div>
            ))}

          </div>

        </section>

        {/* Buying Checklist */}
        <section className="my-12 rounded-2xl bg-muted/40 p-6 sm:p-8">

          <h2 className="mb-6 text-2xl font-bold text-primary">
            نکات مهم قبل از خرید ملک در {name}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="flex gap-3">
              <ShieldCheck className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="mb-2 font-bold">
                  بررسی سند و مالکیت
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  مالکیت، مشخصات سند، بازداشت یا محدودیت‌های
                  احتمالی و وضعیت حقوقی ملک را بررسی کنید.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Home className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="mb-2 font-bold">
                  بررسی ساختمان
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  کیفیت ساخت، تأسیسات، مشاعات، پارکینگ،
                  انباری و وضعیت نگهداری ساختمان را ارزیابی کنید.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <MapPin className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="mb-2 font-bold">
                  بررسی موقعیت ملک
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  دسترسی به مسیرهای اصلی، خدمات شهری،
                  مراکز موردنیاز و شرایط محیط اطراف را بررسی کنید.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <ClipboardCheck className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="mb-2 font-bold">
                  بررسی قیمت و قرارداد
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  قیمت ملک‌های مشابه را مقایسه و مفاد قرارداد،
                  تعهدات طرفین و زمان تحویل را بررسی کنید.
                </p>
              </div>
            </div>

          </div>

        </section>

        {/* Rent and Sell */}
        <section className="my-12">

          <h2 className="mb-5 text-2xl font-bold text-primary">
            فروش و اجاره ملک در {name} ارومیه
          </h2>

          <p className="mb-5 leading-9 text-muted-foreground">
            اگر قصد فروش خانه یا آپارتمان در {name} را دارید،
            تعیین قیمت منطقی بر اساس شرایط واقعی ملک و مقایسه
            با گزینه‌های مشابه اهمیت زیادی دارد. مشخصات کامل
            ملک، تصاویر مناسب، وضعیت سند و امکانات ساختمان
            در معرفی بهتر آن به خریداران مؤثر هستند.
          </p>

          <p className="leading-9 text-muted-foreground">
            برای اجاره ملک نیز باید مبلغ رهن و اجاره، متراژ،
            تعداد اتاق‌ها، امکانات و زمان تحویل مشخص باشد.
            انتخاب مستأجر و تنظیم قرارداد باید با بررسی
            مدارک و شرایط قانونی انجام شود.
          </p>

        </section>

        {/* Internal Service Links */}
        <section className="my-12 rounded-2xl border bg-card p-6 sm:p-8">

          <h2 className="mb-5 text-xl font-bold text-primary">
            خدمات مرتبط با املاک {name}
          </h2>

          <p className="mb-6 leading-8 text-muted-foreground">
            برای بررسی خدمات تخصصی خرید، فروش و اجاره ملک در
            ارومیه از صفحات زیر استفاده کنید:
          </p>

          <div className="flex flex-wrap gap-3">

            <Link
              href="/buy/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              خرید ملک
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <Link
              href="/sell/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              فروش ملک
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <Link
              href="/rent/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              اجاره ملک
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <Link
              href="/districts/"
              className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium hover:bg-muted"
            >
              سایر محله‌های ارومیه
            </Link>

            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium hover:bg-muted"
            >
              ارتباط با ما
            </Link>

          </div>

        </section>

        {/* Nearby Districts */}
        {nearby.length > 0 && (
          <section className="mt-14" aria-labelledby="nearby-title">

            <h2
              id="nearby-title"
              className="mb-3 text-2xl font-bold text-primary"
            >
              محله‌های مرتبط با {name} ارومیه
            </h2>

            <p className="mb-7 leading-8 text-muted-foreground">
              برای مقایسه موقعیت و شناخت بیشتر بازار املاک،
              صفحات مناطق مرتبط با این محدوده را نیز مطالعه کنید.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {nearby.map((d) => (
                <DistrictCard
                  key={d.slug}
                  district={d}
                />
              ))}
            </div>

          </section>
        )}

        {/* Final CTA */}
        <section
          className="mt-14 rounded-2xl bg-primary p-7 text-center text-primary-foreground sm:p-10"
          aria-labelledby="district-contact-title"
        >

          <h2
            id="district-contact-title"
            className="mb-4 text-2xl font-bold leading-relaxed"
          >
            برای خرید، فروش یا اجاره ملک در {name} مشاوره بگیرید
          </h2>

          <p className="mx-auto mb-7 max-w-2xl leading-8 text-primary-foreground/85">
            برای دریافت اطلاعات، بررسی شرایط ملک و هماهنگی
            مشاوره، با املاک ۳۶۵ در ارتباط باشید.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-4 font-bold text-accent-foreground hover:opacity-90"
            >
              <Phone className="h-5 w-5" />
              {site.phoneDisplay}
            </a>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-7 py-4 font-bold hover:bg-white/10"
            >
              <MessageCircle className="h-5 w-5" />
              مشاوره در واتساپ
            </a>

          </div>

        </section>

      </article>
    </div>
  );
}
