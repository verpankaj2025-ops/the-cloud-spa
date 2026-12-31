/**
 * Metadata Builder Utility for Next.js App Router
 * Generates consistent SEO metadata, Open Graph, Geo tags & Twitter Cards.
 */

import { BUSINESS_DETAILS } from '../constants/business';
import { SEOPageMetadata } from '../types/spa';

interface BuildMetadataParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  imageUrl?: string;
  type?: 'website' | 'article';
  geoPlacename?: string;
}

function limitMetaDescription(description: string): string {
  const normalized = description.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 155) return normalized;

  const preview = normalized.slice(0, 155);
  const sentenceBoundary = preview.lastIndexOf('.');
  if (sentenceBoundary >= 90) {
    return preview.slice(0, sentenceBoundary + 1).trim();
  }

  return preview.slice(0, preview.lastIndexOf(' ')).trim();
}

function buildCompactTitle(title: string): string {
  const withoutLegacyBrand = title
    .replace(/\s*\|\s*The Cloud Spa & Wellness Center Lucknow/gi, '')
    .replace(/\s*\|\s*The Cloud Spa/gi, '')
    .trim();
  const brandSuffix = ' | The Cloud Spa';
  const maxBaseLength = 60 - brandSuffix.length;

  if (withoutLegacyBrand.length <= maxBaseLength) {
    return `${withoutLegacyBrand}${brandSuffix}`;
  }

  const shortened = withoutLegacyBrand
    .slice(0, maxBaseLength - 3)
    .replace(/\s+\S*$/, '')
    .trim();
  return `${shortened}...${brandSuffix}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  imageUrl = `${BUSINESS_DETAILS.url}/images/spa/hero-spa.webp`,
  type = 'website',
  geoPlacename = 'Gomti Nagar, Lucknow',
}: BuildMetadataParams): SEOPageMetadata {
  const canonicalUrl = new URL(
    path.startsWith('/') ? path : `/${path}`,
    BUSINESS_DETAILS.url
  ).toString();

  const fullTitle = buildCompactTitle(title);
  const compactDescription = limitMetaDescription(description);

  const defaultKeywords = [
    'Spa in Gomti Nagar Lucknow',
    'Massage Center in Gomti Nagar Lucknow',
    'Spa near Brijwasi Bakery',
    'Spa in Vivek Khand 4',
    'Thai Massage Gomti Nagar',
    'Deep Tissue Massage Gomti Nagar',
    'Couple Spa Gomti Nagar',
  ];

  const mergedKeywords = Array.from(
    new Set([...keywords, ...defaultKeywords])
  );

  return {
    title: fullTitle,
    description: compactDescription,
    canonicalUrl,

    keywords: mergedKeywords,

    openGraph: {
      title: fullTitle,
      description: compactDescription,
      url: canonicalUrl,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${BUSINESS_DETAILS.name} - ${geoPlacename}`,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: compactDescription,
      images: [imageUrl],
    },

    geoTags: {
      region: 'IN-UP',
      placename: geoPlacename,
      position: `${BUSINESS_DETAILS.geo.latitude};${BUSINESS_DETAILS.geo.longitude}`,
      ICBM: `${BUSINESS_DETAILS.geo.latitude}, ${BUSINESS_DETAILS.geo.longitude}`,
    },
  };
}
