import { MetadataRoute } from 'next';
import { BUSINESS_DETAILS } from '../constants/business';
import { SPA_TREATMENTS } from '../constants/services';
import { LUCKNOW_LOCATIONS } from '../constants/locations';
import { BLOG_POSTS } from '../constants/blog-posts';
import { INDEXABLE_BLOG_SLUGS } from '../constants/seo-keywords';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_DETAILS.url;
  const serviceRoutes: MetadataRoute.Sitemap = SPA_TREATMENTS.map((treatment) => ({
    url: `${baseUrl}/services/${treatment.slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LUCKNOW_LOCATIONS.filter((loc) => loc.slug === 'gomti-nagar').map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.filter((post) => INDEXABLE_BLOG_SLUGS.includes(post.slug as (typeof INDEXABLE_BLOG_SLUGS)[number])).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate || post.publishedDate),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/locations`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/book-now`,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...serviceRoutes,
    ...locationRoutes,
    ...blogRoutes,
  ];
}
