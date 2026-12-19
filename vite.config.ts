import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {blogsData} from './src/data/blogs';
import {
  getBlogSeo,
  getTreatmentSeo,
  pageSeo,
} from './src/data/seoMetadata';
import {treatmentsData} from './src/data/treatments';

interface RouteStaticMeta {
  routePath: string;
  outFile: string;
  title: string;
  description: string;
  keywords: string;
  heading: string;
  headingBn: string;
  summaryBn: string;
  ogType: 'website' | 'article';
  noindex?: boolean;
  includeClinicSchema?: boolean;
  breadcrumbs?: Array<{name: string; path: string}>;
  article?: {
    headline: string;
    description: string;
    datePublished: string;
  };
  medicalCondition?: {
    name: string;
    description: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteJsonLd(
  siteUrl: string,
  meta: RouteStaticMeta
): Record<string, unknown> {
  const cleanPath = meta.routePath.startsWith('/')
    ? meta.routePath
    : `/${meta.routePath}`;
  const canonicalUrl = `${siteUrl}${cleanPath}`;
  const clinicId = `${siteUrl}/#clinic`;
  const physicianId = `${siteUrl}/#physician`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const phones = ['01671-751612', '01837-284926'];
  const sameAs = ['https://www.facebook.com/dr.ashiqur.shuvo'];

  const graphNodes: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: 'Ashik Orthopedic, Sports Injury & Pain Clinic',
      alternateName: 'আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিক',
      inLanguage: ['en', 'bn'],
      publisher: {'@id': clinicId},
    },
    {
      '@type': meta.medicalCondition ? 'MedicalWebPage' : 'WebPage',
      '@id': webpageId,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-US',
      isPartOf: {'@id': websiteId},
      about: meta.medicalCondition
        ? {
            '@type': 'MedicalCondition',
            name: meta.medicalCondition.name,
            description: meta.medicalCondition.description,
          }
        : {'@id': physicianId},
      ...(meta.breadcrumbs && meta.breadcrumbs.length > 0
        ? {breadcrumb: {'@id': breadcrumbId}}
        : {}),
    },
  ];

  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${siteUrl}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
      })),
    });
  }

  const physicianBase: Record<string, unknown> = {
    '@type': ['Physician', 'Person'],
    '@id': physicianId,
    name: 'Dr. Md. Ashiqur Rahman Shuvo',
    alternateName: [
      'ডা. মোহাম্মদ আশিকুর রহমান শুভ',
      'ডাঃ মোহাম্মদ আশিকুর রহমান শুভ',
      'Dr. Md. Ashikur Rahman Shuvo',
    ],
    url: `${siteUrl}/about`,
    image: `${siteUrl}/og-image.jpg`,
    jobTitle:
      'Registrar of Orthopaedic and Trauma | Orthopedic Surgeon | Arthroscopy & Sports Injury Specialist',
    medicalSpecialty: ['Orthopedic', 'SportsMedicine', 'PainManagement'],
    worksFor: [
      {'@id': clinicId},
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
    sameAs,
  };

  const clinicBase: Record<string, unknown> = {
    '@type': meta.includeClinicSchema
      ? ['MedicalClinic', 'MedicalOrganization', 'LocalBusiness']
      : ['MedicalClinic', 'MedicalOrganization'],
    '@id': clinicId,
    name: 'Ashik Orthopedic, Sports Injury & Pain Clinic',
    alternateName: 'আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিক',
    url: siteUrl,
    logo: `${siteUrl}/brand-logo.png`,
    image: `${siteUrl}/og-image.jpg`,
    medicalSpecialty: ['Orthopedic', 'SportsMedicine', 'PainManagement'],
    telephone: phones,
    sameAs,
  };

  if (meta.includeClinicSchema) {
    graphNodes.push(
      {
        ...physicianBase,
        description:
          'Orthopedic Surgeon | Arthroscopy & Sports Injury Specialist — Registrar of Orthopaedic and Trauma, NITOR, Dhaka',
        telephone: phones,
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
        ...clinicBase,
        hasMap: 'https://maps.app.goo.gl/dakzQcB9whWzXoCf6',
        areaServed: [
          {'@type': 'Place', name: 'Wari, Dhaka'},
          {'@type': 'Place', name: 'Old Dhaka'},
          {'@type': 'City', name: 'Dhaka'},
          {'@type': 'Country', name: 'Bangladesh'},
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            '19/1, Rankin Street, Wari (North side of Wari Post Office)',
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
    graphNodes.push(physicianBase, clinicBase);
  }

  if (meta.article) {
    graphNodes.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: meta.article.headline,
      description: meta.article.description,
      datePublished: meta.article.datePublished,
      inLanguage: 'en-US',
      image: `${siteUrl}/og-image.jpg`,
      author: {'@id': physicianId},
      publisher: {'@id': clinicId},
      mainEntityOfPage: {'@id': webpageId},
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  };
}

function renderStaticRouteHtml(
  templateHtml: string,
  siteUrl: string,
  meta: RouteStaticMeta
): string {
  const cleanPath = meta.routePath.startsWith('/')
    ? meta.routePath
    : `/${meta.routePath}`;
  const enUrl = `${siteUrl}${cleanPath}`;
  const bnUrl = `${siteUrl}${cleanPath}?lang=bn`;
  const robotsValue = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let html = templateHtml
    .replace(
      /<title data-seo-static="true">[\s\S]*?<\/title>/,
      `<title data-seo-static="true">${escapeHtml(meta.title)}</title>`
    )
    .replace(
      /<meta\s+name="description"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="keywords" content="${escapeHtml(meta.keywords)}" data-seo-static="true" />`
    )
    .replace(
      /<meta name="robots"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="robots" content="${robotsValue}" data-seo-static="true" />`
    )
    .replace(
      /<link rel="canonical"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<link rel="canonical" href="${escapeHtml(enUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<link rel="alternate" hreflang="en"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<link rel="alternate" hreflang="bn"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<link rel="alternate" hreflang="bn" href="${escapeHtml(bnUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<link rel="alternate" hreflang="x-default"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" data-seo-static="true" />`
    )
    .replace(
      /<meta property="og:type"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta property="og:type" content="${meta.ogType}" data-seo-static="true" />`
    )
    .replace(
      /<meta property="og:url"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta property="og:url" content="${escapeHtml(enUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+name="twitter:url"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="twitter:url" content="${escapeHtml(enUrl)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" data-seo-static="true" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?data-seo-static="true"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" data-seo-static="true" />`
    );

  if (!meta.noindex) {
    const schemaJson = JSON.stringify(buildRouteJsonLd(siteUrl, meta)).replace(
      /</g,
      '\\u003c'
    );
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-seo-static="true">${schemaJson}</script>\n  </head>`
    );
  }

  const noscriptBlock = `
    <noscript>
      <main style="max-width:860px;margin:2rem auto;padding:1rem;font-family:sans-serif;line-height:1.6;">
        <h1>${escapeHtml(meta.heading)}</h1>
        <p>${escapeHtml(meta.headingBn)}</p>
        <p>${escapeHtml(meta.description)}</p>
        <p>${escapeHtml(meta.summaryBn)}</p>
        <p><strong>Chamber:</strong> Ashik Orthopedic, Sports Injury &amp; Pain Clinic — 19/1, Rankin Street, Wari, Dhaka-1203 (North side of Wari Post Office). Sat, Mon, Wed &amp; Thu: 6:00 PM – 10:00 PM. Call: +880 1671-751612, +880 1837-284926.</p>
        <nav aria-label="Primary">
          <a href="/">Home</a> |
          <a href="/about">About</a> |
          <a href="/treatments">Treatments</a> |
          <a href="/journals">Research &amp; Events</a> |
          <a href="/blogs">Blogs</a> |
          <a href="/contact">Contact</a>
        </nav>
      </main>
    </noscript>`;

  html = html.replace('<div id="root"></div>', `<div id="root"></div>${noscriptBlock}`);
  return html;
}

export default defineConfig(() => {
  const basePath = process.env.VITE_BASE_PATH || '/';
  const siteUrl = (
    process.env.VITE_SITE_URL || 'https://drshuvobd.com'
  ).replace(/\/$/, '');

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets-and-prerender-seo',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const templatePath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(templatePath)) {
            return;
          }
          const templateHtml = fs.readFileSync(templatePath, 'utf-8');

          const routes: RouteStaticMeta[] = [
            {
              routePath: '/',
              outFile: 'index.html',
              title: pageSeo.home.title.en,
              description: pageSeo.home.description.en,
              keywords: pageSeo.home.keywords.en,
              heading: 'Dr. Md. Ashiqur Rahman Shuvo — Orthopedic Surgeon | Arthroscopy & Sports Injury Specialist',
              headingBn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ — অর্থোপেডিক সার্জন | আর্থ্রোস্কোপি ও স্পোর্টস ইনজুরি বিশেষজ্ঞ',
              summaryBn: pageSeo.home.description.bn,
              ogType: 'website',
              includeClinicSchema: true,
            },
            {
              routePath: '/about',
              outFile: 'about/index.html',
              title: pageSeo.about.title.en,
              description: pageSeo.about.description.en,
              keywords: pageSeo.about.keywords.en,
              heading: 'About Dr. Md. Ashiqur Rahman Shuvo — Registrar of Orthopaedic and Trauma, NITOR',
              headingBn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ — পরিচিতি, শিক্ষা, অভিজ্ঞতা ও প্রশিক্ষণ',
              summaryBn: pageSeo.about.description.bn,
              ogType: 'website',
              includeClinicSchema: true,
              breadcrumbs: [
                {name: 'Home', path: '/'},
                {name: 'About', path: '/about'},
              ],
            },
            {
              routePath: '/treatments',
              outFile: 'treatments/index.html',
              title: pageSeo.treatments.title.en,
              description: pageSeo.treatments.description.en,
              keywords: pageSeo.treatments.keywords.en,
              heading: 'Orthopedic, Arthroscopy & Sports Injury Treatments',
              headingBn: 'অর্থোপেডিক, স্পোর্টস ইনজুরি ও জয়েন্ট ব্যথার চিকিৎসাসেবা',
              summaryBn: pageSeo.treatments.description.bn,
              ogType: 'website',
              breadcrumbs: [
                {name: 'Home', path: '/'},
                {name: 'Treatments', path: '/treatments'},
              ],
            },
            {
              routePath: '/journals',
              outFile: 'journals/index.html',
              title: pageSeo.journals.title.en,
              description: pageSeo.journals.description.en,
              keywords: pageSeo.journals.keywords.en,
              heading: 'Research & Events — Dr. Md. Ashiqur Rahman Shuvo',
              headingBn: 'গবেষণা ও সম্মেলন — ডা. মোহাম্মদ আশিকুর রহমান শুভ',
              summaryBn: pageSeo.journals.description.bn,
              ogType: 'website',
              breadcrumbs: [
                {name: 'Home', path: '/'},
                {name: 'Research & Events', path: '/journals'},
              ],
            },
            {
              routePath: '/blogs',
              outFile: 'blogs/index.html',
              title: pageSeo.blogs.title.en,
              description: pageSeo.blogs.description.en,
              keywords: pageSeo.blogs.keywords.en,
              heading: 'Orthopedic & Sports Injury Health Education Blog',
              headingBn: 'হাড়, জয়েন্ট ও স্পোর্টস ইনজুরি স্বাস্থ্য ব্লগ',
              summaryBn: pageSeo.blogs.description.bn,
              ogType: 'website',
              breadcrumbs: [
                {name: 'Home', path: '/'},
                {name: 'Blogs', path: '/blogs'},
              ],
            },
            {
              routePath: '/contact',
              outFile: 'contact/index.html',
              title: pageSeo.contact.title.en,
              description: pageSeo.contact.description.en,
              keywords: pageSeo.contact.keywords.en,
              heading: 'Appointment & Chamber Location — Wari, Dhaka',
              headingBn: 'যোগাযোগ ও অ্যাপয়েন্টমেন্ট — ওয়ারী, ঢাকা',
              summaryBn: pageSeo.contact.description.bn,
              ogType: 'website',
              includeClinicSchema: true,
              breadcrumbs: [
                {name: 'Home', path: '/'},
                {name: 'Contact', path: '/contact'},
              ],
            },
            {
              routePath: '/404',
              outFile: '404.html',
              title: pageSeo.notFound.title.en,
              description: pageSeo.notFound.description.en,
              keywords: pageSeo.notFound.keywords.en,
              heading: 'Page Not Found',
              headingBn: 'পৃষ্ঠাটি পাওয়া যায়নি',
              summaryBn: pageSeo.notFound.description.bn,
              ogType: 'website',
              noindex: true,
            },
            ...treatmentsData.map((item): RouteStaticMeta => {
              const seo = getTreatmentSeo(item, 'en');
              return {
                routePath: `/treatments/${item.slug}`,
                outFile: `treatments/${item.slug}/index.html`,
                title: seo.title,
                description: seo.description,
                keywords: seo.keywords,
                heading: item.title.en,
                headingBn: item.title.bn,
                summaryBn: item.shortSummary.bn,
                ogType: 'website',
                breadcrumbs: [
                  {name: 'Home', path: '/'},
                  {name: 'Treatments', path: '/treatments'},
                  {name: item.title.en, path: `/treatments/${item.slug}`},
                ],
                medicalCondition: {
                  name: item.title.en,
                  description: item.shortSummary.en,
                },
              };
            }),
            ...blogsData.map((post): RouteStaticMeta => {
              const seo = getBlogSeo(post, 'en');
              return {
                routePath: `/blogs/${post.slug}`,
                outFile: `blogs/${post.slug}/index.html`,
                title: seo.title,
                description: seo.description,
                keywords: seo.keywords,
                heading: post.title.en,
                headingBn: post.title.bn,
                summaryBn: post.excerpt.bn,
                ogType: 'article',
                breadcrumbs: [
                  {name: 'Home', path: '/'},
                  {name: 'Blogs', path: '/blogs'},
                  {name: post.title.en, path: `/blogs/${post.slug}`},
                ],
                article: {
                  headline: post.title.en,
                  description: post.excerpt.en,
                  datePublished: post.publishedDate,
                },
              };
            }),
          ];

          for (const route of routes) {
            const targetPath = path.resolve(distDir, route.outFile);
            fs.mkdirSync(path.dirname(targetPath), {recursive: true});
            const rendered = renderStaticRouteHtml(templateHtml, siteUrl, route);
            fs.writeFileSync(targetPath, rendered, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
