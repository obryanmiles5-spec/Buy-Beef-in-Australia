'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock, ShieldCheck } from 'lucide-react';
import SiteLayout from '@/components/SiteLayout';
import { BlogPost } from '@/lib/types';

interface BlogPostPageClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export default function BlogPostPageClient({ post, relatedPosts }: BlogPostPageClientProps) {
  const breadcrumbs = [
    { label: 'Butcher Guides & Recipes', href: '/blog' },
    { label: post.title },
  ];

  return (
    <SiteLayout
      currentView="blog"
      breadcrumbs={breadcrumbs}
      backFallbackHref="/blog"
      backFallbackLabel="All Guides"
      showBackBar={true}
    >
      <article className="py-10 sm:py-14 bg-[#F8F5EF] text-[#151515]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A1F2B] hover:text-[#5A1720] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Butcher Journal</span>
            </Link>
            <span className="text-xs font-mono text-stone-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C7903E]" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-[#7A1F2B] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                {post.category}
              </span>
              <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider">
                {post.readingTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#151515] leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          <div className="aspect-[16/9] rounded-sm overflow-hidden mb-8 bg-stone-950 border border-[#EAE6DF] shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="bg-white rounded-sm border border-[#EAE6DF] p-6 sm:p-10 shadow-xs space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="mt-8 pt-6 border-t border-[#EAE6DF] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2E6B4D]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified NSW 2642 Master Butcher Guide</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/shop/beef"
                  className="bg-[#7A1F2B] hover:bg-[#5A1720] text-white px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                >
                  <span>Shop Featured Beef Cuts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/shop"
                  className="bg-[#F8F5EF] hover:bg-[#EAE6DF] text-[#151515] border border-[#EAE6DF] px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Browse Full Catalog
                </Link>
              </div>
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#EAE6DF]">
              <h2 className="font-serif text-2xl font-bold text-[#151515] mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#7A1F2B]" />
                <span>More Butcher Guides &amp; Recipes</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="bg-white rounded-sm border border-[#EAE6DF] hover:border-[#C7903E] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C7903E] font-bold block mb-1">
                          {rel.category}
                        </span>
                        <h3 className="font-serif text-base font-bold text-[#151515] group-hover:text-[#7A1F2B] transition-colors line-clamp-2 mb-2">
                          {rel.title}
                        </h3>
                        <p className="text-xs text-stone-600 line-clamp-2">{rel.excerpt}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4 text-[11px] font-bold uppercase tracking-wider text-[#7A1F2B] flex items-center gap-1">
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </SiteLayout>
  );
}
