import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';

import {
  SPA_TREATMENTS,
  getTreatmentBySlug,
} from '../../../constants/services';
import {
  TARGET_LOCALITIES,
  BUSINESS_DETAILS,
} from '../../../constants/business';
import { buildPageMetadata } from '../../../lib/metadata-builder';
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateLocalBusinessSchema,
  generateServiceSchema,
} from '../../../lib/schema-generator';
import { ServiceDetailClient } from '../../../components/services/ServiceDetailClient';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SPA_TREATMENTS.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  if (treatment.slug !== slug) {
    return {
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: `${BUSINESS_DETAILS.url}/services/${treatment.slug}`,
      },
    };
  }

  const canonicalPath = `/services/${treatment.slug}`;
  const absoluteImageUrl = treatment.image.src.startsWith('http')
    ? treatment.image.src
    : `${BUSINESS_DETAILS.url}${treatment.image.src}`;

  const startingPrice =
    treatment.priceINR[60] ?? Object.values(treatment.priceINR)[0];

  const compactServiceTitles: Record<string, string> = {
    'thai-massage': 'Thai Massage in Gomti Nagar',
    'balinese-massage': 'Balinese Massage in Gomti Nagar',
    'deep-tissue-massage': 'Deep Tissue Massage in Gomti Nagar',
    'swedish-massage': 'Swedish Massage in Gomti Nagar',
    aromatherapy: 'Aromatherapy Massage in Gomti Nagar',
    'hot-stone-massage': 'Hot Stone Massage in Gomti Nagar',
    'couple-spa': 'Couple Spa in Gomti Nagar',
    'steam-bath': 'Steam Bath in Gomti Nagar',
    jacuzzi: 'Jacuzzi Spa in Gomti Nagar',
    'body-scrub': 'Body Scrub in Gomti Nagar',
  };
  const serviceTitle = compactServiceTitles[treatment.slug] ?? treatment.name;

const meta = buildPageMetadata({
  title: serviceTitle,
  description:
    `${treatment.shortDescription} Sessions from ₹${startingPrice}. Book at The Cloud Spa, Gomti Nagar.`,
  path: canonicalPath,
  keywords: treatment.targetKeywords,
  imageUrl: absoluteImageUrl,
  type: 'website',
  geoPlacename: 'Gomti Nagar, Lucknow',
});

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,

    alternates: {
      canonical: `${BUSINESS_DETAILS.url}${canonicalPath}`,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },

    openGraph: {
      title: meta.openGraph.title,
      description: meta.openGraph.description,
      url: `${BUSINESS_DETAILS.url}${canonicalPath}`,
      type: 'website',
      siteName: BUSINESS_DETAILS.name,
      locale: 'en_IN',
      images: [
        {
          url: absoluteImageUrl,
          width: treatment.image.width,
          height: treatment.image.height,
          alt: treatment.image.alt,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: meta.twitter.title,
      description: meta.twitter.description,
      images: [absoluteImageUrl],
    },

    other: {
      'geo.region': meta.geoTags.region,
      'geo.placename': meta.geoTags.placename,
      'geo.position': meta.geoTags.position,
      ICBM: meta.geoTags.ICBM,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  if (treatment.slug !== slug) {
    permanentRedirect(`/services/${treatment.slug}`);
  }

  const relatedTreatments = SPA_TREATMENTS
    .filter((item) => item.id !== treatment.id)
    .slice(0, 3);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/', position: 1 },
    { name: 'Services', url: '/services', position: 2 },
    {
      name: treatment.name,
      url: `/services/${treatment.slug}`,
      position: 3,
    },
  ]);

  const startingPrice = Math.min(...Object.values(treatment.priceINR));
  const directAnswerFaqs = [
    {
      question: `What is the starting price for ${treatment.name} in Gomti Nagar?`,
      answer: `${treatment.name} starts at ₹${startingPrice.toLocaleString('en-IN')} for the shortest listed session. Longer durations and availability can vary, so call or WhatsApp before visiting.`,
    },
    {
      question: `How long does a ${treatment.name.toLowerCase()} session take?`,
      answer: `${treatment.name} is available in ${treatment.durationMinutes.join(', ')} minute sessions. The team can suggest a duration based on your comfort and wellness goal.`,
    },
    {
      question: `How can I book ${treatment.name.toLowerCase()} at The Cloud Spa?`,
      answer:
        'Call +91 94556 71995, use WhatsApp booking, or submit the appointment form. The Cloud Spa is near Brijwasi Bakery in Vivek Khand 4, Gomti Nagar and is open daily from 11 AM to 8 PM.',
    },
  ];

  const pageTreatment = {
    ...treatment,
    faqs: [...treatment.faqs, ...directAnswerFaqs],
  };

  const serviceSchema = generateServiceSchema(treatment);
  const localBusinessSchema = generateLocalBusinessSchema();
  const faqSchema = generateFAQSchema(pageTreatment.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <ServiceDetailClient
        treatment={pageTreatment}
        relatedTreatments={relatedTreatments}
        localities={TARGET_LOCALITIES}
      />
    </>
  );
}
