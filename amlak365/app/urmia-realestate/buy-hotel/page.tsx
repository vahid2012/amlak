import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { HotelInquiryForm } from '@/components/HotelInquiryForm';
import { site } from '@/lib/site';

const canonical = `${site.domain}/urmia-realestate/buy-hotel/`;
const title = 'خرید و فروش هتل در ارومیه | مشاوره معامله و سرمایه‌گذاری هتل';
const description = 'درخواست خرید یا فروش هتل، هتل‌آپارتمان، مهمان‌پذیر و اقامتگاه در ارومیه؛ راهنمای بررسی سند، مجوز بهره‌برداری، درآمد، هزینه‌ها و ارزش‌گذاری با املاک ۳۶۵.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'website', locale: 'fa_IR', siteName: site.name, images: [{ url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=630&q=80&auto=format', width: 1200, height: 630, alt: 'خرید و فروش هتل در ارومیه' }] },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

const faqs = [
  { q: 'برای خرید هتل در ارومیه چه مدارکی باید بررسی شود؟', a: 'سند و سوابق ثبتی، کاربری ملک، مجوزهای ساخت و بهره‌برداری، وضعیت بدهی‌ها، قراردادهای جاری و مدارک تجهیزات باید با کمک متخصصان مربوط بررسی شوند. نوع مجوز لازم به نوع و وضعیت مجموعه بستگی دارد.' },
  { q: 'آیا می‌توان هتل فعال را همراه با تجهیزات خرید؟', a: 'این موضوع به توافق طرفین و وضعیت حقوقی دارایی‌ها بستگی دارد. باید فهرست دقیق تجهیزات، مالکیت آن‌ها، وضعیت فنی، قراردادهای کارکنان و تعهدات مجموعه در قرارداد مشخص شود.' },
  { q: 'قیمت فروش هتل چگونه تعیین می‌شود؟', a: 'ارزش‌گذاری باید با توجه به موقعیت، مساحت، تعداد اتاق، کیفیت بنا، وضعیت سند و مجوزها، تجهیزات، درآمد و هزینه‌های قابل راستی‌آزمایی و قیمت املاک قابل مقایسه انجام شود. اعلام قیمت بدون بررسی مدارک و بازدید قابل اتکا نیست.' },
  { q: 'برای فروش هتل چه اطلاعاتی لازم است؟', a: 'محدوده و نشانی کلی، مساحت زمین و زیربنا، تعداد اتاق، وضعیت فعالیت، نوع سند، مجوزهای موجود، تجهیزات اصلی، قیمت پیشنهادی و تصاویر غیرمحرمانه برای ارزیابی اولیه مفید هستند.' },
  { q: 'آیا املاک ۳۶۵ موجودی قطعی هتل را در سایت نمایش می‌دهد؟', a: 'در این صفحه آگهی یا قیمت ساختگی منتشر نمی‌شود. وضعیت فایل‌های قابل ارائه، شرایط معرفی و امکان بازدید پس از دریافت درخواست و بررسی اطلاعات اعلام خواهد شد.' },
];

const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Service', name: 'مشاوره خرید و فروش هتل در ارومیه', serviceType: 'Hotel property sale and acquisition advisory', description, provider: { '@type': 'RealEstateAgent', name: site.name, url: site.domain, telephone: site.phoneTel }, areaServed: { '@type': 'City', name: 'ارومیه' }, url: canonical },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'خانه', item: site.domain }, { '@type': 'ListItem', position: 2, name: 'خرید و فروش هتل در ارومیه', item: canonical }] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

export default function BuyHotelPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'خرید و فروش هتل در ارومیه' }]} />
      <header className="mt-6 overflow-hidden rounded-2xl bg-primary text-primary-foreground">
        <div className="grid items-center gap-0 lg:grid-cols-[1.05fr_.95fr]">
          <div className="p-6 sm:p-10 lg:p-12">
            <p className="mb-3 text-sm font-bold text-amber-300">املاک تجاری و گردشگری | ارومیه</p>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl">خرید و فروش هتل در ارومیه</h1>
            <p className="mt-5 max-w-2xl leading-8 text-primary-foreground/85">برای خرید، فروش یا واگذاری هتل، هتل‌آپارتمان، مهمان‌پذیر و مجموعه اقامتی، پیش از مذاکره قیمت و مدارک را دقیق بررسی کنید. املاک ۳۶۵ درخواست شما را برای بررسی اولیه و هماهنگی مشاوره دریافت می‌کند.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#hotel-inquiry" className="rounded-lg bg-amber-400 px-5 py-3 font-extrabold text-slate-950">ثبت درخواست خرید یا فروش</a>
              <a href={`tel:${site.phoneTel}`} className="rounded-lg border border-white/40 px-5 py-3 font-bold text-white">تماس: {site.phoneDisplay}</a>
            </div>
            <p className="mt-4 text-xs text-primary-foreground/70">بدون نمایش قیمت، ظرفیت یا آگهی تأییدنشده</p>
          </div>
          <div className="relative min-h-64 lg:min-h-full">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85&auto=format" alt="نمای داخلی یک مجموعه هتل برای معرفی خدمات خرید و فروش هتل" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-primary/50 to-transparent" />
          </div>
        </div>
      </header>

      <nav aria-label="دسترسی سریع" className="my-6 flex flex-wrap gap-2 text-sm">
        {[['راهنمای خرید','#buy'],['راهنمای فروش','#sell'],['بررسی حقوقی','#legal'],['ارزش‌گذاری','#valuation'],['پرسش‌های متداول','#faq'],['ثبت درخواست','#hotel-inquiry']].map(([label, href]) => <a key={href} href={href} className="rounded-full border border-border px-4 py-2 hover:bg-muted">{label}</a>)}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          <section id="buy" className="scroll-mt-24">
            <h2 className="text-2xl font-extrabold text-primary">راهنمای خرید هتل و اقامتگاه در ارومیه</h2>
            <p className="mt-4 leading-8 text-muted-foreground">خرید هتل فقط خرید یک ساختمان نیست؛ خریدار ممکن است هم‌زمان با ملک، تجهیزات، قراردادها، مجوزها و تعهدات یک کسب‌وکار فعال روبه‌رو شود. پیش از هر پیشنهاد، مشخص کنید معامله شامل عرصه و اعیان، سرقفلی یا حقوق کسب‌وکار، تجهیزات و نام تجاری هست یا خیر. هرکدام از این موارد باید جداگانه احراز و در قرارداد تعریف شود.</p>
            <h3 className="mt-7 text-xl font-bold">انواع مجموعه قابل بررسی</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {['هتل و هتل‌آپارتمان','مهمان‌پذیر و مهمان‌سرا','بوتیک‌هتل و اقامتگاه بوم‌گردی','مجتمع گردشگری و ساختمان مناسب تبدیل به هتل'].map(x => <div key={x} className="rounded-xl border border-border bg-card p-4"><h4 className="font-bold">{x}</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">بررسی جداگانه کاربری، مجوز، ظرفیت عملیاتی، وضعیت فنی و امکان انتقال حقوق مرتبط ضروری است.</p></div>)}
            </div>
            <h3 className="mt-7 text-xl font-bold">چک‌لیست اولیه خریدار</h3>
            <ul className="mt-3 list-disc space-y-2 pr-6 leading-8 text-muted-foreground">
              <li>احراز هویت مالک و زنجیره مالکیت؛ بررسی بازداشت، رهن، محدودیت انتقال و حقوق اشخاص ثالث.</li>
              <li>تطبیق سند، پایان‌کار، نقشه و کاربری با وضعیت واقعی ساختمان.</li>
              <li>استعلام اصالت، اعتبار، دامنه فعالیت و قابلیت انتقال مجوزهای گردشگری از مرجع صادرکننده.</li>
              <li>بازدید فنی از سازه، تأسیسات، آسانسور، سیستم اعلام و اطفای حریق، برق اضطراری و تجهیزات آشپزخانه.</li>
              <li>بررسی بدهی‌های مالیاتی، بیمه‌ای، عوارض، قبوض، دعاوی و تعهدات قراردادی.</li>
              <li>راستی‌آزمایی درآمد با اسناد قابل اتکا، تفکیک درآمد اتاق از سایر خدمات و محاسبه هزینه‌های واقعی بهره‌برداری.</li>
            </ul>
          </section>

          <section id="sell" className="mt-12 scroll-mt-24 border-t border-border pt-9">
            <h2 className="text-2xl font-extrabold text-primary">فروش هتل در ارومیه؛ آماده‌سازی فایل فروش</h2>
            <p className="mt-4 leading-8 text-muted-foreground">برای معرفی حرفه‌ای هتل به خریدار، اطلاعات قابل راستی‌آزمایی و تصاویر واقعی اهمیت بیشتری از متن تبلیغاتی دارند. در مرحله اول اطلاعات کلی ارائه کنید و مدارک حساس را فقط پس از احراز هویت طرف مذاکره و از مسیر امن در اختیار مشاور حقوقی قرار دهید.</p>
            <ol className="mt-4 list-decimal space-y-2 pr-6 leading-8 text-muted-foreground">
              <li>مشخصات پایه: موقعیت، مساحت زمین و زیربنا، تعداد طبقات و اتاق‌ها.</li>
              <li>وضعیت بهره‌برداری: فعال، غیرفعال، در حال بازسازی یا آماده تجهیز.</li>
              <li>وضعیت حقوقی: نوع سند، کاربری، پایان‌کار و مجوزهای مرتبط.</li>
              <li>امکانات: پارکینگ، رستوران، سالن، آسانسور، تأسیسات و تجهیزات قابل انتقال.</li>
              <li>اطلاعات اقتصادی: درآمد و هزینه مستند، نرخ اشغال دوره‌ای و هزینه تعمیر و نگهداری.</li>
              <li>شرایط واگذاری: قیمت پیشنهادی، نحوه پرداخت، زمان تحویل و اقلام داخل معامله.</li>
            </ol>
          </section>

          <section id="legal" className="mt-12 scroll-mt-24 border-t border-border pt-9">
            <h2 className="text-2xl font-extrabold text-primary">بررسی حقوقی و مجوزهای هتل</h2>
            <p className="mt-4 leading-8 text-muted-foreground">عنوان «هتل» در تبلیغ یا تابلو به‌تنهایی اثبات‌کننده مجوز یا امکان ادامه فعالیت نیست. نوع مجوز، مرجع صادرکننده، دارنده مجوز، نشانی و ظرفیت مجاز باید با وضعیت واقعی تطبیق داده شود. همچنین انتقال مالکیت ساختمان لزوماً به معنای انتقال خودکار مجوز بهره‌برداری نیست. استعلام را مستقیماً از مرجع ذی‌صلاح انجام دهید و نتیجه را شرط قرارداد قرار دهید.</p>
            <p className="mt-3 leading-8 text-muted-foreground">این راهنما جایگزین بررسی وکیل، کارشناس رسمی، حسابدار و متخصص تأسیسات نیست. پیش از پرداخت بیعانه یا امضای تعهد قطعی، بررسی مستقل و استعلام رسمی ضروری است.</p>
          </section>

          <section id="valuation" className="mt-12 scroll-mt-24 border-t border-border pt-9">
            <h2 className="text-2xl font-extrabold text-primary">ارزش‌گذاری و تحلیل اقتصادی هتل</h2>
            <p className="mt-4 leading-8 text-muted-foreground">ارزش یک مجموعه اقامتی را نباید فقط با ضرب تعداد اتاق در یک عدد تخمینی تعیین کرد. ارزیابی باید دست‌کم دو بخش مستقل داشته باشد: ارزش ملک و ارزش کسب‌وکار/تجهیزات. در تحلیل درآمدی، درآمد واقعی اتاق‌ها، نرخ اشغال مستند، متوسط نرخ فروش اتاق، درآمد جانبی، هزینه نیروی انسانی، انرژی، تعمیرات، کارمزد پلتفرم‌ها، مالیات و سرمایه لازم برای نوسازی بررسی می‌شود.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[520px] text-right text-sm">
                <thead className="bg-muted"><tr><th className="p-3">محور بررسی</th><th className="p-3">مدرک یا اقدام لازم</th><th className="p-3">ریسک در صورت بی‌توجهی</th></tr></thead>
                <tbody className="divide-y divide-border">
                  <tr><td className="p-3 font-semibold">درآمد</td><td className="p-3">گزارش فروش و گردش حساب قابل تطبیق</td><td className="p-3">برآورد غیرواقعی بازده</td></tr>
                  <tr><td className="p-3 font-semibold">مجوز</td><td className="p-3">استعلام از مرجع صادرکننده</td><td className="p-3">توقف یا محدودیت بهره‌برداری</td></tr>
                  <tr><td className="p-3 font-semibold">ساختمان</td><td className="p-3">بازدید فنی و گزارش کارشناسی</td><td className="p-3">هزینه پنهان بازسازی</td></tr>
                  <tr><td className="p-3 font-semibold">تعهدات</td><td className="p-3">بررسی مالیات، بیمه و قراردادها</td><td className="p-3">انتقال بدهی یا اختلاف</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12 rounded-xl bg-muted/60 p-5 sm:p-7">
            <h2 className="text-xl font-extrabold text-primary">محدوده خدمات املاک ۳۶۵</h2>
            <p className="mt-3 leading-8 text-muted-foreground">تمرکز این صفحه بر درخواست‌های خرید و فروش مجموعه‌های اقامتی در ارومیه و محدوده‌های اطراف است. امکان معرفی هر فایل، بازدید یا مذاکره منوط به احراز اطلاعات، رضایت مالک و بررسی شرایط همان مورد است. برای سایر خدمات ملکی می‌توانید از <Link className="font-bold text-accent underline" href="/buy/">صفحه خرید ملک</Link>، <Link className="font-bold text-accent underline" href="/sell/">صفحه فروش ملک</Link> و <Link className="font-bold text-accent underline" href="/hotel-booking/">راهنمای رزرو هتل</Link> بازدید کنید.</p>
          </section>

          <section id="faq" className="mt-12 scroll-mt-24 border-t border-border pt-9">
            <h2 className="text-2xl font-extrabold text-primary">پرسش‌های متداول خرید و فروش هتل</h2>
            <div className="mt-4 space-y-3">{faqs.map(f => <details key={f.q} className="rounded-xl border border-border bg-card p-4"><summary className="cursor-pointer font-bold leading-7">{f.q}</summary><p className="mt-3 leading-8 text-muted-foreground">{f.a}</p></details>)}</div>
          </section>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="font-bold text-primary">مشاوره خرید و فروش هتل</p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">برای شروع، نوع درخواست و مشخصات کلی مجموعه را ارسال کنید.</p>
            <a href="#hotel-inquiry" className="mt-4 block rounded-lg bg-primary px-4 py-3 text-center font-bold text-primary-foreground">ثبت درخواست</a>
            <a href={`tel:${site.phoneTel}`} className="mt-3 block text-center font-bold text-accent">{site.phoneDisplay}</a>
          </div>
          <div className="rounded-xl bg-muted p-5 text-sm leading-7 text-muted-foreground"><strong className="text-foreground">نکته مهم:</strong> هیچ قیمت، درآمد، تعداد اتاق یا مجوزی بدون سند معتبر در این صفحه به‌عنوان واقعیت یک فایل معاملاتی اعلام نمی‌شود.</div>
        </aside>
      </div>

      <div className="mt-12"><HotelInquiryForm /></div>
    </div>
  );
}
