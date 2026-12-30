import { MetadataRoute } from 'next';
import { districts } from '@/lib/districts';
import { blogPosts } from '@/lib/blog-posts';
import { hotels } from '@/lib/hotels';
import { site } from '@/lib/site';

const baseUrl = site.domain;

export default function sitemap(): MetadataRoute.Sitemap {
  // Only include routes that are generated and intended to be indexed.
  const staticRoutes = [
    '/',
    '/about/',
    '/blog/',
    '/buy/',
    '/buy-factory/',
    '/celebration-venue/',
    '/construction-partnership/',
    '/contact/',
    '/districts/',
    '/exchange/',
    '/hotel-booking/',
    '/meeting-hall/',
    '/property-management/',
    '/rent/',
    '/sell/',
    '/villa-garden/',
    '/urmia-realestate/',
    '/urmia-realestate/buy-hotel/',
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: 'weekly' as const,
      priority: route === '/' ? 1 : 0.7,
    })),
    ...districts.map((district) => ({
      url: `${baseUrl}/districts/${district.slug}/`,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    })),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...hotels.map((hotel) => ({
      url: `${baseUrl}/hotel-booking/${hotel.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  ];
}
