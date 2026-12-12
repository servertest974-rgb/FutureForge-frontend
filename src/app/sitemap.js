export const revalidate = 3600;

export default async function sitemap() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.futureforge.in').replace(/\/$/, '');
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    { path: '', changeFrequency: 'daily', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/initiatives', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/employment-portal', changeFrequency: 'daily', priority: 0.9 },
    { path: '/registration', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/join-us', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/government-schemes', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/blog', changeFrequency: 'daily', priority: 0.9 },
    { path: '/media-centre', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/support-us', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact-us', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.4 },
  ].map((item) => ({
    url: `${siteUrl}${item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  let blogRoutes = [];
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${apiBase}/api/blog`, {
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.posts)) {
        blogRoutes = data.posts
          .filter((p) => p?.slug)
          .map((p) => ({
            url: `${siteUrl}/blog/${p.slug}`,
            lastModified: p.updatedAt ? new Date(p.updatedAt) : p.publishedAt ? new Date(p.publishedAt) : now,
            changeFrequency: 'weekly',
            priority: 0.8,
          }));
      }
    }
  } catch {
    // Graceful fallback during offline builds
  }

  return [...staticRoutes, ...blogRoutes];
}
