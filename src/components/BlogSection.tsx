import {ArrowRight} from 'lucide-react';
import {BLOG_ARTICLES, BlogArticle} from '../data/blogArticles';
import {BlogArticleCard} from './BlogArticleCard';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
  onOpenBlog: () => void;
}

const FEATURED_ARTICLES = BLOG_ARTICLES.slice(0, 3);

export function BlogSection({onSelectArticle, onOpenBlog}: BlogSectionProps) {
  return (
    <section id="dicas" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#355779]/80">
              Blog do Soninho · Destaques
            </p>
            <h2
              className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Últimos artigos para compreender o sono com mais leveza
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#355779]/90">
              Confira algumas leituras em destaque ou acesse o Blog do Soninho para explorar todos
              os artigos por categoria.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBlog}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#355779] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
          >
            <span>Ver todos os artigos</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ARTICLES.map((article, index) => (
            <BlogArticleCard
              key={article.id}
              article={article}
              index={index}
              onSelectArticle={onSelectArticle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

