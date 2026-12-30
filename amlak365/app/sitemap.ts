import { MetadataRoute } from 'next';
import { districts } from '@/lib/districts';
import { blogPosts } from '@/lib/blog-posts';
import { hotels } from '@/lib/hotels';
import { services } from '@/lib/services';
import { site } from '@/lib/site';

const baseUrl = site.domain;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about/',
    '/blog/',
    '/contact/',
    '/districts/',
    '/hotel-booking/',
    '/urmia-realestate/',
  ];

  const serviceRoutes = services.map((service) =>
    service.slug === 'buy-hotel'
      ? '/urmia-realestate/buy-hotel/'
      : `/${service.slug}/`
  );

  const uniqueRoutes = [...new Set([...staticRoutes, ...serviceRoutes])];

  return [
    ...uniqueRoutes.map((route) => ({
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
