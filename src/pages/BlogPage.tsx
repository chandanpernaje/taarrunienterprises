import { useState } from 'react';
import { ArrowUpRight, Check, FileText } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/taarruniData';
import { Link } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

const CATEGORIES = [
  'All',
  'Marketing Solutions',
  'IT Solutions',
  'Application Development',
] as const;

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Blog & Insights"
        title="Ideas that drive"
        accentWord="digital growth."
        subtitle="Perspectives from Taarruni’s digital marketing strategists, web architects, and application engineering teams."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        rightSlot={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors shadow-xs"
          >
            Discuss a Strategy
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="flex flex-wrap gap-2.5 mb-12">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors border cursor-pointer ${
                    active
                      ? 'bg-[#2E6F56] text-white border-[#2E6F56]'
                      : 'bg-[#FAF9F6] text-[#5A605D] border-[#1F2421]/12 hover:text-[#1F2421]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <RevealOnScroll key={post.title} delay={idx * 0.06}>
                <article className="h-full rounded-3xl border border-[#1F2421]/10 bg-[#FAF9F6] hover:bg-white hover:border-[#2E6F56]/35 hover:shadow-sm transition-all p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="px-3.5 py-1 rounded-full bg-white border border-[#1F2421]/10 text-xs font-semibold text-[#C84B3B]">
                        {post.category}
                      </span>
                      <FileText className="w-4 h-4 text-[#5A605D]" aria-hidden="true" />
                    </div>

                    <h2 className="font-display text-2xl font-medium text-[#1F2421] leading-snug mb-3">
                      {post.title}
                    </h2>
                    <p className="text-sm md:text-base text-[#5A605D] leading-relaxed mb-6">
                      {post.summary}
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#1F2421]/10">
                      {post.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5 text-sm text-[#1F2421]/85">
                          <Check className="w-4 h-4 text-[#2E6F56] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E6F56] hover:underline"
                    >
                      Speak with our team
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
