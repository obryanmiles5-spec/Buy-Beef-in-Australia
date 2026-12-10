import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, BUSINESS_CONFIG } from '@/lib/data';
import BlogPostPageClient from '@/components/BlogPostPageClient';

export const dynamicParams = true;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function findPost(slugOrId: string) {
  const normalized = decodeURIComponent(slugOrId).toLowerCase().trim();
  return BLOG_POSTS.find(
    (p) =>
      p.slug.toLowerCase() === normalized ||
      p.id.toLowerCase() === normalized
  );
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return { title: 'Guide Not Found' };

  return {
    title: `${post.title} | ${BUSINESS_CONFIG.businessName}`,
    description: post.excerpt,
    alternates: {
      canonical: `https://${BUSINESS_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://${BUSINESS_CONFIG.domain}/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }],
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.businessName,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.businessName,
    },
    mainEntityOfPage: `https://${BUSINESS_CONFIG.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostPageClient post={post} relatedPosts={relatedPosts} />
    </>
  );
}
