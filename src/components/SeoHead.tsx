import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ArticleSchemaInput {
  headline: string;
  description: string;
  datePublished: string;
  image?: string;
}

export interface MedicalConditionSchemaInput {
  name: string;
  description: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  type?: 'website' | 'article';
  imagePath?: string;
  imageAlt?: string;
  includeClinicSchema?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  article?: ArticleSchemaInput;
  medicalCondition?: MedicalConditionSchemaInput;
  noindex?: boolean;
}

export function SeoHead({
  title,
  description,
  keywords,
  path = '/',
  type = 'website',
  imagePath = '/og-image.jpg',
  imageAlt = `${siteConfig.doctor.name.en} — ${siteConfig.chamber.name.en}`,
  includeClinicSchema = false,
  breadcrumbs,
  article,
  medicalCondition,
  noindex = false,
}: SeoHeadProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    document
      .querySelectorAll('head [data-seo-static="true"]')
      .forEach((node) => node.remove());
  }, []);

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const enUrl = `${baseUrl}${cleanPath}`;
  const bnUrl = `${baseUrl}${cleanPath}?lang=bn`;
  const isBnUrl =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('lang') === 'bn';
  const canonicalUrl = isBnUrl ? bnUrl : enUrl;
  const normalizedImagePath = imagePath.startsWith('data:')
    ? '/og-image.jpg'
    : imagePath;
  const resolvedImage = normalizedImagePath.startsWith('http')
    ? normalizedImagePath
    : `${baseUrl}${normalizedImagePath.startsWith('/') ? normalizedImagePath : `/${normalizedImagePath}`}`;

  const clinicId = `${baseUrl}/#clinic`;
  const physicianId = `${baseUrl}/#physician`;
  const websiteId = `${baseUrl}/#website`;
  const webpageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const sameAsLinks = [
    siteConfig.socialLinks.facebook,
    siteConfig.socialLinks.googleBusinessProfile,
  ].filter((link): link is string => Boolean(link && link.trim().length > 0));

  const graphNodes: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: baseUrl,
      name: siteConfig.chamber.name.en,
      alternateName: siteConfig.chamber.name.bn,
      inLanguage: ['en', 'bn'],
      publisher: { '@id': clinicId },
    },
    {
      '@type': medicalCondition ? 'MedicalWebPage' : 'WebPage',
      '@id': webpageId,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: lang === 'bn' ? 'bn-BD' : 'en-US',
      isPartOf: { '@id': websiteId },
      about: medicalCondition
        ? {
            '@type': 'MedicalCondition',
            name: medicalCondition.name,
            description: medicalCondition.description,
          }
        : { '@id': physicianId },
      ...(breadcrumbs && breadcrumbs.length > 0
        ? { breadcrumb: { '@id': breadcrumbId } }
        : {}),
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${baseUrl}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
      })),
    });
  }

  const physicianBaseNode: Record<string, unknown> = {
    '@type': ['Physician', 'Person'],
    '@id': physicianId,
    name: siteConfig.doctor.name.en,
    alternateName: [
      siteConfig.doctor.name.bn,
      siteConfig.doctor.shortBrand.bn,
      'Dr. Md. Ashikur Rahman Shuvo',
    ],
    url: `${baseUrl}/about`,
    image: `${baseUrl}/og-image.jpg`,
    jobTitle: `${siteConfig.doctor.currentDesignation.en} | ${siteConfig.doctor.specialization.en}`,
    medicalSpecialty: ['Orthopedic', 'SportsMedicine', 'PainManagement'],
    worksFor: [
      { '@id': clinicId },
      {
        '@type': 'Hospital',
        name: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR)',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
      },
    ],
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
  };

  const clinicBaseNode: Record<string, unknown> = {
    '@type': includeClinicSchema
      ? ['MedicalClinic', 'MedicalOrganization', 'LocalBusiness']
      : ['MedicalClinic', 'MedicalOrganization'],
    '@id': clinicId,
    name: siteConfig.chamber.name.en,
    alternateName: siteConfig.chamber.name.bn,
    url: baseUrl,
    logo: `${baseUrl}/brand-logo.png`,
    image: `${baseUrl}/og-image.jpg`,
    medicalSpecialty: ['Orthopedic', 'SportsMedicine', 'PainManagement'],
    telephone: siteConfig.chamber.phones.map((p) => p.display),
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
  };

  if (includeClinicSchema) {
    graphNodes.push(
      {
        ...physicianBaseNode,
        description: `${siteConfig.doctor.specialization.en} — ${siteConfig.doctor.currentDesignation.en}, NITOR, Dhaka`,
        telephone: siteConfig.chamber.phones.map((p) => p.display),
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'MS in Orthopedic Surgery (Bangladesh Medical University / formerly BSMMU, Dhaka, 2022)',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'MBBS (Dhaka National Medical College, Dhaka, 2010)',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'certificate',
            name: 'AO Trauma Basic Course (Singapore, 2024)',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'fellowship',
            name: 'Fellowship in Musculoskeletal USG in Pain Medicine (India, 2024)',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'certificate',
            name: 'Six Months Hands-on Arthroscopic Training at NITOR (Dhaka, 2025)',
          },
        ],
      },
      {
        ...clinicBaseNode,
        hasMap: siteConfig.chamber.googleMapsDirectionsUrl,
        areaServed: [
          { '@type': 'Place', name: 'Wari, Dhaka' },
          { '@type': 'Place', name: 'Old Dhaka' },
          { '@type': 'City', name: 'Dhaka' },
          { '@type': 'Country', name: 'Bangladesh' },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '19/1, Rankin Street, Wari (North side of Wari Post Office)',
          addressLocality: 'Dhaka',
          addressRegion: 'Dhaka',
          postalCode: '1203',
          addressCountry: 'BD',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday', 'Monday', 'Wednesday', 'Thursday'],
            opens: '18:00',
            closes: '22:00',
          },
        ],
      }
    );
  } else {
    graphNodes.push(physicianBaseNode, clinicBaseNode);
  }

  if (article) {
    const resolvedArticleImage =
      article.image && !article.image.startsWith('data:')
        ? article.image.startsWith('http')
          ? article.image
          : `${baseUrl}${article.image.startsWith('/') ? article.image : `/${article.image}`}`
        : `${baseUrl}/og-image.jpg`;

    graphNodes.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: article.headline,
      description: article.description,
      datePublished: article.datePublished,
      inLanguage: lang === 'bn' ? 'bn-BD' : 'en-US',
      image: resolvedArticleImage,
      author: { '@id': physicianId },
      publisher: { '@id': clinicId },
      mainEntityOfPage: { '@id': webpageId },
    });
  }

  const schemaDocument = {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  };

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={siteConfig.doctor.name.en} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="theme-color" content="#0B2D5C" />
      {siteConfig.seo.googleSiteVerification && (
        <meta
          name="google-site-verification"
          content={siteConfig.seo.googleSiteVerification}
        />
      )}

      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="bn" href={bnUrl} />
      <link rel="alternate" hrefLang="x-default" href={enUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteConfig.chamber.name.en} />
      <meta property="og:locale" content={lang === 'bn' ? 'bn_BD' : 'en_US'} />
      <meta
        property="og:locale:alternate"
        content={lang === 'bn' ? 'en_US' : 'bn_BD'}
      />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify(schemaDocument)}
        </script>
      )}
    </Helmet>
  );
}
