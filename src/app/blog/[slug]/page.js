import React, { cache } from 'react';
import BlogArticleClient from './BlogArticleClient';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://www.futureforge.in';

const fetchArticleBySlug = cache(async (slug) => {
  if (!slug) return null;
  try {
    const res = await fetch(`${API_BASE}/api/blog/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.post) return null;
    return data;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchArticleBySlug(slug);
  const post = data?.post;

  if (!post) {
    return {
      title: 'Blog',
      description:
        'Explore education, skills, career guidance, government schemes, and community empowerment articles by Future Forge.',
    };
  }

  const titleText = post.titleHi || post.titleEn || 'Blog';
  const brandPrefix = post.titleHi ? 'फ्यूचर फोर्ज' : 'Future Forge';
  const descText =
    post.excerptHi ||
    post.excerptEn ||
    post.titleEn ||
    'Future Forge knowledge and empowerment article.';
  const ogImage = post.coverImage
    ? post.coverImage.startsWith('http')
      ? post.coverImage
      : `${SITE_URL}${post.coverImage}`
    : `${SITE_URL}/assets/blog-1.jpg`;

  return {
    title: {
      absolute: `${brandPrefix} | ${titleText}`,
    },
    description: String(descText).slice(0, 165),
    keywords: Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : ['Future Forge', post.category],
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
    },
    openGraph: {
      title: titleText,
      description: String(descText).slice(0, 165),
      type: 'article',
      url: `${SITE_URL}/blog/${slug}`,
      images: [{ url: ogImage, alt: titleText }],
      publishedTime: post.publishedAt || post.createdAt || undefined,
      authors: post.author ? [post.author] : ['Future Forge Editorial Team'],
    },
    twitter: {
      card: 'summary_large_image',
      title: titleText,
      description: String(descText).slice(0, 165),
      images: [ogImage],
    },
  };
}

export default async function BlogArticleReaderPage({ params }) {
  const { slug } = await params;
  const data = await fetchArticleBySlug(slug);

  return (
    <BlogArticleClient
      slug={slug}
      initialPost={data?.post || null}
      initialRelated={Array.isArray(data?.relatedPosts) ? data.relatedPosts : []}
      initialComments={Array.isArray(data?.comments) ? data.comments : []}
    />
  );
}
