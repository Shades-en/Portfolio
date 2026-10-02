import type { Metadata } from 'next';

import { publicUrl } from '@/constants';

import { education, profile, seo, social } from './content';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || publicUrl;

export const siteMetadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: profile.name, url: social.linkedin.url }],
  creator: profile.name,
  publisher: profile.name,
  icons: { icon: seo.icon.icon, apple: seo.icon.appleTouchIcon },
  verification: { google: seo.googleSiteVerification },
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: seo.title,
    description: seo.description,
    siteName: profile.name,
    images: [{ url: seo.ogImage, alt: seo.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
};

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  worksFor: { '@type': 'Organization', name: profile.company },
  address: { '@type': 'PostalAddress', addressLocality: profile.location },
  email: profile.email,
  telephone: profile.phone,
  url: siteUrl,
  sameAs: [social.linkedin.url, social.github.url, social.medium.url],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Full Stack Development',
    'Python',
    'React.js',
    'Cloud Computing',
    'Accessibility Technology',
  ],
  keywords: seo.keywords,
  alumniOf: { '@type': 'EducationalOrganization', name: education.institution },
};
