 'use client';

import { useMemo, useState } from 'react';
import { site } from '@/lib/site';

type Intent = 'buy' | 'sell';
const types = ['هتل', 'هتل آپارتمان', 'مهمان‌پذیر', 'بوتیک‌هتل', 'اقامتگاه بوم‌گردی', 'مجتمع گردشگری', 'زمین یا ساختمان مناسب احداث هتل', 'سایر'];

export function HotelInquiryForm() {
  const [intent, setIntent] = useState<Intent>('buy');
  const [type, setType] = useState('هتل');
  const [location, setLocation] = useState('ارومیه');
  const [budget, setBudget] = useState('');
  const [capacity, setCapacity] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const message = useMemo(() => [
    'درخواست مشاوره تخصصی هتل - املاک ۳۶۵',
    `نوع درخواست: ${intent === 'buy' ? 'خرید' : 'فروش'}`,
    `نوع مجموعه: ${type}`,
    `محدوده: ${location || 'تعیین نشده'}`,
    `بودجه/قیمت مدنظر: ${budget || 'تعیین نشده'}`,
    `تعداد اتاق یا ظرفیت: ${capacity || 'تعیین نشده'}`,
    `نام: ${name || 'ثبت نشده'}`,
    `شماره تماس: ${phone || 'ثبت نشده'}`,
    `توضیحات: ${notes || 'ندارد'}`,
  ].join('\n'), [intent, type, location, budget, capacity, name, phone, notes]);

  return (
    <section id="hotel-inquiry" className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8" aria-labelledby="hotel-inquiry-title">
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold text-accent">شروع مذاکره محرمانه</p>
        <h2 id="hotel-inquiry-title" className="text-2xl font-bold text-primary">درخواست خرید یا فروش هتل</h2>
        <p className="mt-2 leading-7 text-muted-foreground">اطلاعات اولیه را وارد کنید تا درخواست شما در واتساپ برای املاک ۳۶۵ ارسال شود. ثبت این فرم به معنی تأیید موجودی، قیمت یا انجام معامله نیست.</p>
      </div>
      <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-muted p-1" role="group" aria-label="نوع درخواست">
        <button type="button" onClick={() => setIntent('buy')} aria-pressed={intent === 'buy'} className={`rounded-lg px-4 py-3 font-bold transition ${intent === 'buy' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground'}`}>متقاضی خرید هستم</button>
        <button type="button" onClick={() => setIntent('sell')} aria-pressed={intent === 'sell'} className={`rounded-lg px-4 py-3 font-bold transition ${intent === 'sell' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground'}`}>قصد فروش دارم</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">نوع مجموعه
          <select value={type} onChange={e => setType(e.target.value)} className="min-h-12 rounded-lg border border-input bg-background px-3">
            {types.map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">شهر / محدوده
          <input value={location} onChange={e => setLocation(e.target.value)} placeholder="مثلاً ارومیه، جاده بند..." className="min-h-12 rounded-lg border border-input bg-background px-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">{intent === 'buy' ? 'بودجه تقریبی خرید' : 'قیمت پیشنهادی فروش'}
          <input value={budget} onChange={e => setBudget(e.target.value)} placeholder="مثلاً بازه بودجه به تومان" className="min-h-12 rounded-lg border border-input bg-background px-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">تعداد اتاق / ظرفیت
          <input value={capacity} onChange={e => setCapacity(e.target.value)} placeholder="در صورت اطلاع" className="min-h-12 rounded-lg border border-input bg-background px-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">نام و نام خانوادگی
          <input value={name} onChange={e => setName(e.target.value)} className="min-h-12 rounded-lg border border-input bg-background px-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">شماره تماس
          <input value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" placeholder="09..." className="min-h-12 rounded-lg border border-input bg-background px-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold sm:col-span-2">توضیحات تکمیلی
          <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="وضعیت سند، مجوز، فعال یا غیرفعال بودن، تجهیزات و شرایط معامله..." className="rounded-lg border border-input bg-background p-3" />
        </label>
      </div>
      <a href={`https://wa.me/989143403431?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:opacity-90 sm:w-auto">ارسال درخواست در واتساپ</a>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">اطلاعات تماس فقط برای پیگیری همین درخواست استفاده می‌شود. از ارسال مدارک هویتی یا اسناد محرمانه در پیام اولیه خودداری کنید.</p>
      <a className="mt-2 inline-block text-sm font-semibold text-accent underline" href={`tel:${site.phoneTel}`}>تماس مستقیم: {site.phoneDisplay}</a>
    </section>
  );
}
