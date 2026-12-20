
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { site, navGroups } from '@/lib/site';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const getNewHref = (href: string) => {
    if (href.startsWith('/')) {
      return `/urmia-realestate${href}`;
    }
    return href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-amber-400/30 bg-[#07172e] text-white shadow-lg">
      <div className="container-page flex min-h-20 items-center justify-between gap-3 py-2">

        {/* Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setMobileOpen(false)}
          aria-label="املاک ۳۶۵ - صفحه اصلی"
        >
          <Image
            src="/logo-amlak365.png"
            alt="لوگوی املاک ۳۶۵"
            width={150}
            height={90}
            priority
            className="h-14 w-auto object-contain sm:h-16"
            sizes="(max-width: 640px) 110px, 150px"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navGroups.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setOpenGroup(group.label)}
              onMouseLeave={() => setOpenGroup(null)}
            >
              <button
                type="button"
                aria-expanded={openGroup === group.label}
                className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-amber-300"
              >
                {group.label}
                <ChevronDown className="h-4 w-4 text-amber-400" />
              </button>

              {openGroup === group.label && (
                <div className="absolute right-0 top-full z-50 pt-2">
                  <div className="w-60 rounded-xl border border-amber-400/20 bg-[#0b203d] py-2 text-white shadow-2xl">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={getNewHref(link.href)}
                        className="block px-4 py-3 text-sm transition-colors hover:bg-white/10 hover:text-amber-300"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            href="/urmia-realestate/"
            className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-amber-300"
          >
            مناطق
          </Link>

          <Link
            href="/urmia-realestate/blog/"
            className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-amber-300"
          >
            وبلاگ
          </Link>

          <Link
            href="/urmia-realestate/contact/"
            className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-amber-300"
          >
            تماس
          </Link>
        </nav>

        {/* Contact and Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden sm:flex items-center gap-2 rounded-lg bg-gradient-to-l from-amber-300 to-yellow-500 px-4 py-2.5 text-sm font-extrabold text-[#07172e] shadow-md transition-transform hover:scale-[1.03]"
          >
            <Phone className="h-4 w-4" />
            {site.phoneDisplay}
          </a>

          <button
            type="button"
            className="rounded-lg border border-white/15 p-2.5 transition-colors hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-amber-400/20 bg-[#091b34] lg:hidden">
          <nav className="container-page space-y-2 py-4">

            {navGroups.map((group) => (
              <div key={group.label} className="rounded-lg">
                <button
                  type="button"
                  onClick={() =>
                    setOpenGroup(
                      openGroup === group.label ? null : group.label
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-bold text-amber-300 hover:bg-white/5"
                  aria-expanded={openGroup === group.label}
                >
                  {group.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openGroup === group.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openGroup === group.label && (
                  <div className="mr-3 border-r border-amber-400/30 py-1">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={getNewHref(link.href)}
                        className="block px-4 py-2.5 text-sm text-white/85 hover:text-amber-300"
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="space-y-1 border-t border-white/10 pt-3">
              <Link
                href="/urmia-realestate/"
                className="block rounded-lg px-3 py-3 text-sm hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                مناطق
              </Link>

              <Link
                href="/urmia-realestate/blog/"
                className="block rounded-lg px-3 py-3 text-sm hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                وبلاگ
              </Link>

              <Link
                href="/urmia-realestate/contact/"
                className="block rounded-lg px-3 py-3 text-sm hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                تماس
              </Link>
            </div>

            <a
              href={`tel:${site.phoneTel}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-amber-300 to-yellow-500 px-4 py-3 font-extrabold text-[#07172e]"
            >
              <Phone className="h-5 w-5" />
              {site.phoneDisplay}
            </a>
          </nav>
        </div>
      )}

      <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
    </header>
  );
}
