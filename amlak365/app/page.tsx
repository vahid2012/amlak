
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MapPin,
  Building2,
  Hotel,
  Factory,
  TrendingUp,
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  ClipboardCheck,
  Home as HomeIcon,
} from 'lucide-react';

import { site } from '@/lib/site';
import { services } from '@/lib/services';
import { districts } from '@/lib/districts';
import { blogPosts } from '@/lib/blog-posts';
import { images } from '@/lib/images';

import { DistrictCard } from '@/components/DistrictCard';
import { ServiceCard } from '@/components/ServiceCard';
import { BlogCard } from '@/components/BlogCard';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'خرید، فروش و اجاره ملک در ارومیه | املاک ۳۶۵',
  description:
    'املاک ۳۶۵؛ مرجع معرفی خدمات خرید آپارتمان، فروش خانه، اجاره ملک، خرید ویلا و باغ و سرمایه‌گذاری ملکی در ارومیه. آشنایی با محله‌ها و دریافت مشاوره ملکی.',
  path: '/',
  image: images.ogDefault,
});

const faqs = [
  {
    question: 'چگونه برای خرید ملک در ارومیه اقدام کنیم؟',
    answer:
      'ابتدا بودجه، نوع ملک و محله موردنظر خود را مشخص کنید. سپس برای دریافت اطلاعات و هماهنگی بازدید از گزینه‌های موجود با املاک ۳۶۵ تماس بگیرید.',
  },
  {
    question: 'برای فروش آپارتمان در ارومیه چه خدماتی ارائه می‌شود؟',
    answer:
      'خدمات مشاوره اولیه قیمت‌گذاری، معرفی ملک به متقاضیان، هماهنگی بازدید و پیگیری مراحل معامله بر اساس شرایط هر ملک ارائه می‌شود.',
  },
  {
    question: 'کدام مناطق ارومیه برای خرید خانه مناسب هستند؟',
    answer:
      'انتخاب محله مناسب به بودجه، هدف خرید، دسترسی، امکانات و نوع ساختمان بستگی دارد. برای مقایسه مناطق مختلف ارومیه می‌توانید راهنمای محله‌های سایت را مطالعه کنید.',
  },
  {
    question: 'آیا امکان خرید ویلا و باغ در اطراف ارومیه وجود دارد؟',
    answer:
      'بله. برای بررسی ویلا و باغ در اطراف ارومیه باید موقعیت، کاربری زمین، وضعیت سند، مجوز ساخت و دسترسی به امکانات بررسی شود.',
  },
  {
    question: 'چگونه برای اجاره خانه در ارومیه درخواست بدهیم؟',
    answer:
      'نوع ملک، محله موردنظر، بودجه رهن و اجاره و زمان جابه‌جایی خود را از طریق تماس یا واتساپ اعلام کنید.',
  },
  {
    question: 'آیا املاک ۳۶۵ خدمات املاک تجاری و صنعتی دارد؟',
    answer:
      'بله. خدمات مرتبط با املاک تجاری، کارخانه، هتل، مشارکت در ساخت، معاوضه و مدیریت املاک نیز در مجموعه خدمات املاک ۳۶۵ قرار دارند.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function Home() {
  const featuredDistricts = districts
    .filter((d) => d.tier === 'A')
    .slice(0, 8);

  const latestBlogs = blogPosts.slice(0, 3);

  const mainServices = services.filter((s) =>
    ['buy', 'sell', 'rent'].includes(s.slug)
  );

  const otherServices = services.filter(
    (s) => !['buy', 'sell', 'rent'].includes(s.slug)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden bg-primary text-primary-foreground"
        aria-labelledby="home-title"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={images.hero}
            alt="نمای ساختمان‌های مسکونی و بازار خرید و فروش ملک در ارومیه"
            width={1600}
            height={900}
            priority
            sizes="100vw"
            className="h-full w-full object-cover opacity-20"
          />
        </div>

        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <MapPin className="h-4 w-4" />
              خدمات تخصصی املاک در ارومیه
            </div>

            <h1
              id="home-title"
              className="mb-6 text-3xl font-extrabold leading-relaxed sm:text-4xl lg:text-5xl"
            >
              خرید، فروش و اجاره ملک در ارومیه
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-9 text-primary-foreground/90">
              املاک ۳۶۵ مرجعی برای آشنایی با خدمات خرید آپارتمان،
              فروش خانه، اجاره ملک، خرید ویلا و باغ و بررسی
              فرصت‌های سرمایه‌گذاری ملکی در ارومیه است.
              اطلاعات محله‌ها و خدمات ملکی را بررسی کنید و
              متناسب با بودجه و هدف خود برای انتخاب ملک تصمیم بگیرید.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-4 font-bold text-accent-foreground transition-opacity hover:opacity-90"
                aria-label={`تماس با املاک ۳۶۵: ${site.phoneDisplay}`}
              >
                <Phone className="h-5 w-5" />
                تماس با املاک ۳۶۵
              </a>

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-7 py-4 font-bold transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" />
                مشاوره از طریق واتساپ
              </a>
            </div>

            <p className="mt-5 text-sm text-primary-foreground/75">
              شماره تماس: {site.phoneDisplay}
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section
        className="container-page py-16"
        aria-labelledby="main-services-title"
      >
        <div className="mb-10 text-center">
          <h2
            id="main-services-title"
            className="mb-4 text-2xl font-bold text-primary sm:text-3xl"
          >
            خدمات خرید، فروش و اجاره ملک در ارومیه
          </h2>

          <p className="mx-auto max-w-3xl leading-8 text-muted-foreground">
            برای خرید خانه، فروش آپارتمان یا اجاره ملک در ارومیه،
            خدمات اصلی املاک ۳۶۵ را بررسی کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {mainServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted/30 py-16">
        <div className="container-page">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-2xl font-bold text-primary sm:text-3xl">
              نکات مهم در انتخاب و معامله ملک در ارومیه
            </h2>

            <p className="mx-auto max-w-3xl leading-8 text-muted-foreground">
              انتخاب ملک مناسب به بررسی قیمت، موقعیت، وضعیت سند،
              نوع کاربری و امکانات ملک نیاز دارد.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border bg-card p-6">
              <HomeIcon className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-3 text-lg font-bold">
                تعیین هدف و بودجه
              </h3>
              <p className="text-sm leading-8 text-muted-foreground">
                مشخص کنید ملک را برای سکونت، اجاره‌داری،
                استفاده تجاری یا سرمایه‌گذاری می‌خواهید.
              </p>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <ClipboardCheck className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-3 text-lg font-bold">
                بررسی ملک و مدارک
              </h3>
              <p className="text-sm leading-8 text-muted-foreground">
                وضعیت سند، کاربری، مشخصات فنی، امکانات ساختمان
                و شرایط حقوقی ملک را پیش از معامله بررسی کنید.
              </p>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <ShieldCheck className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-3 text-lg font-bold">
                پیگیری مراحل معامله
              </h3>
              <p className="text-sm leading-8 text-muted-foreground">
                هماهنگی بازدید، مذاکره و بررسی شرایط قرارداد
                را با دقت و بر اساس مدارک انجام دهید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section
        className="container-page py-16"
        aria-labelledby="other-services-title"
      >
        <div className="mb-10 text-center">
          <h2
            id="other-services-title"
            className="mb-4 text-2xl font-bold text-primary sm:text-3xl"
          >
            سایر خدمات املاک ۳۶۵
          </h2>

          <p className="mx-auto max-w-3xl leading-8 text-muted-foreground">
            خدمات مرتبط با املاک تجاری، صنعتی، گردشگری،
            مشارکت در ساخت و سرمایه‌گذاری در ارومیه.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {otherServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* Investment */}
      <section className="bg-muted/30 py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="mb-5 text-2xl font-bold leading-relaxed text-primary sm:text-3xl">
                سرمایه‌گذاری در املاک ارومیه؛ مسکونی، تجاری و صنعتی
              </h2>

              <p className="mb-5 leading-9 text-muted-foreground">
                بازار املاک ارومیه به آپارتمان و خانه محدود نیست.
                خرید ویلا و باغ، ملک تجاری، کارخانه، هتل و مشارکت
                در ساخت نیز از زمینه‌های قابل بررسی هستند.
              </p>

              <p className="mb-7 leading-9 text-muted-foreground">
                انتخاب فرصت مناسب به بررسی قیمت، موقعیت،
                وضعیت حقوقی، هزینه‌های نگهداری و بازده احتمالی
                سرمایه‌گذاری بستگی دارد.
              </p>

              <Link
                href="/urmia-realestate/buy-hotel/"
                className="inline-flex items-center gap-2 font-bold text-accent hover:underline"
              >
                بررسی خدمات خرید هتل
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border bg-card p-5">
                <Hotel className="mb-3 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-bold">هتل و اقامتگاه</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  خرید و بررسی املاک گردشگری
                </p>
              </div>

              <div className="rounded-xl border bg-card p-5">
                <Factory className="mb-3 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-bold">ملک صنعتی</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  کارخانه، انبار و واحد صنعتی
                </p>
              </div>

              <div className="rounded-xl border bg-card p-5">
                <Building2 className="mb-3 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-bold">املاک تجاری</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  ملک تجاری و مدیریت املاک
                </p>
              </div>

              <div className="rounded-xl border bg-card p-5">
                <TrendingUp className="mb-3 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-bold">مشارکت در ساخت</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  بررسی فرصت‌های ساخت و توسعه
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Districts */}
      <section
        className="container-page py-16"
        aria-labelledby="districts-title"
      >
        <div className="mb-10 text-center">
          <h2
            id="districts-title"
            className="mb-4 text-2xl font-bold text-primary sm:text-3xl"
          >
            محله‌های مناسب خرید و اجاره ملک در ارومیه
          </h2>

          <p className="mx-auto max-w-3xl leading-8 text-muted-foreground">
            موقعیت جغرافیایی، دسترسی، امکانات و بودجه را
            هنگام انتخاب محله برای خرید یا اجاره خانه در ارومیه
            در کنار هم بررسی کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDistricts.map((d) => (
            <DistrictCard key={d.slug} district={d} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/districts/"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            مشاهده راهنمای تمام مناطق ارومیه
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/30 py-16">
        <div className="container-page">
          <div className="mx-auto max-w-4xl">
            <div className="mb-9 text-center">
              <h2 className="mb-4 text-2xl font-bold text-primary sm:text-3xl">
                سوالات متداول خرید، فروش و اجاره ملک در ارومیه
              </h2>

              <p className="leading-8 text-muted-foreground">
                پاسخ پرسش‌های متداول درباره خدمات ملکی و
                سرمایه‌گذاری در بازار املاک ارومیه.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border bg-card p-5"
                >
                  <summary className="cursor-pointer list-none font-bold leading-8 text-foreground">
                    <span className="flex items-center justify-between gap-4">
                      {faq.question}
                      <span className="text-xl text-accent transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>

                  <p className="mt-4 border-t pt-4 text-sm leading-8 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog */}
      <section
        className="container-page py-16"
        aria-labelledby="blog-title"
      >
        <div className="mb-10 text-center">
          <h2
            id="blog-title"
            className="mb-4 text-2xl font-bold text-primary sm:text-3xl"
          >
            راهنمای خرید، فروش و سرمایه‌گذاری ملک در ارومیه
          </h2>

          <p className="mx-auto max-w-3xl leading-8 text-muted-foreground">
            مقالات آموزشی املاک ۳۶۵ برای شناخت بازار مسکن،
            انتخاب محله و آشنایی با نکات معاملات ملکی.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestBlogs.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 font-bold text-accent hover:underline"
          >
            مشاهده تمام مقالات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="bg-primary text-primary-foreground"
        aria-labelledby="contact-title"
      >
        <div className="container-page py-16 text-center">
          <h2
            id="contact-title"
            className="mb-5 text-2xl font-bold sm:text-3xl"
          >
            برای خرید، فروش یا اجاره ملک در ارومیه مشاوره بگیرید
          </h2>

          <p className="mx-auto mb-8 max-w-2xl leading-9 text-primary-foreground/85">
            نوع ملک، محله موردنظر و بودجه خود را اعلام کنید
            تا برای بررسی گزینه‌های مناسب و هماهنگی مشاوره
            با املاک ۳۶۵ در ارتباط باشید.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-4 font-bold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="h-5 w-5" />
              {site.phoneDisplay}
            </a>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-8 py-4 font-bold hover:bg-white/10"
            >
              <MessageCircle className="h-5 w-5" />
              ارتباط در واتساپ
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
