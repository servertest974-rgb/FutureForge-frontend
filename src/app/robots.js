export default function robots() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.futureforge.in').replace(/\/$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/master-admin', '/volunteer', '/login'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
