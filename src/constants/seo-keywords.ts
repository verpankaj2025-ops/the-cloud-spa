/**
 * Search-intent matrix for The Cloud Spa.
 * These phrases are used for page planning and direct-answer content; Google does not
 * use the legacy meta-keywords tag as a ranking signal.
 */

export const SEO_KEYWORD_CLUSTERS = {
  primaryLocalKeywords: [
    'spa in Gomti Nagar Lucknow',
    'massage center in Gomti Nagar Lucknow',
    'spa near Brijwasi Bakery',
    'spa in Vivek Khand 4',
    'spa near Patrakarpuram',
    'spa near me Gomti Nagar',
  ],

  serviceIntentKeywords: [
    'Thai massage Gomti Nagar',
    'deep tissue massage Gomti Nagar',
    'Balinese massage Gomti Nagar',
    'Swedish massage Gomti Nagar',
    'full body massage Gomti Nagar',
    'couple spa Gomti Nagar',
    'Jacuzzi spa Gomti Nagar',
    'body scrub Gomti Nagar',
  ],

  supportingLocalKeywords: [
    'spa near Vibhuti Khand',
    'spa near Vipul Khand',
    'massage near Indira Nagar Lucknow',
    'spa near Hazratganj Lucknow',
    'spa near Riverside Mall Lucknow',
    'wellness center Gomti Nagar',
  ],

  researchKeywords: [
    'Thai massage vs deep tissue massage',
    'which massage is good for desk stiffness',
    'what to expect during a spa appointment',
    'how to choose a massage duration',
    'spa preparation and aftercare',
  ],

  faqSchemaQuestions: [
    {
      question: 'Where is The Cloud Spa located?',
      answer:
        'The Cloud Spa & Wellness Center is located at 4/526 Vivek Khand 4, Gomti Nagar, Lucknow, near Brijwasi Bakery. Call or WhatsApp before visiting to confirm the route and current availability.',
    },
    {
      question: 'What massage services are available in Gomti Nagar?',
      answer:
        'The Cloud Spa lists Thai, Balinese, Deep Tissue, Swedish, Full Body Massage, Couple Spa and selected wellness facilities. Availability and duration should be confirmed with the front desk.',
    },
    {
      question: 'What is the opening time?',
      answer:
        'The Cloud Spa is open daily from 11:00 AM to 8:00 PM. Appointment availability can vary by day and treatment.',
    },
    {
      question: 'How can I book an appointment?',
      answer:
        'Call +91 94556 71995, use the WhatsApp booking link, or submit the appointment form on the website. Share your preferred service, duration and visit time.',
    },
    {
      question: 'Which massage should I choose for everyday stiffness?',
      answer:
        'Thai Massage may suit guests looking for assisted stretching, while Deep Tissue Massage is intended for a firmer, targeted experience. Discuss comfort, injuries and expectations with the spa team before booking.',
    },
  ],
} as const;

/**
 * Keep only pages with clear local, service or practical wellness intent in the index.
 * Other legacy articles remain available only after direct navigation while their content is reviewed.
 */
export const INDEXABLE_BLOG_SLUGS = [
  'benefits-of-thai-massage',
  'thai-massage-vs-deep-tissue-massage',
  'deep-tissue-massage-for-office-workers',
  'how-often-should-you-get-a-massage',
  'spa-before-wedding',
  'massage-for-it-professionals',
  'massage-after-gym',
  'benefits-of-aromatherapy',
  'swedish-massage-guide',
  'weekend-relaxation-guide',
  'couple-spa-date-ideas-lucknow',
  'body-scrub-and-exfoliation-guide',
  'vip-spa-etiquette-guide',
  'customizing-your-massage-pressure',
] as const;
