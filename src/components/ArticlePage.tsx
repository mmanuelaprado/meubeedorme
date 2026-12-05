import {ArrowLeft, Check} from 'lucide-react';
import {BLOG_ARTICLES, BlogArticle} from '../data/blogArticles';
import {BlogArticleCard} from './BlogArticleCard';

interface ArticlePageProps {
  article: BlogArticle;
  onBackToBlog: () => void;
  onBackHome: () => void;
  onSelectArticle: (article: BlogArticle) => void;
  onStartForm: () => void;
}

export function ArticlePage({
  article,
  onBackToBlog,
  onBackHome,
  onSelectArticle,
  onStartForm,
}: ArticlePageProps) {
  const relatedArticles = BLOG_ARTICLES.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToBlog}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-4 py-2 text-sm font-semibold text-[#355779] shadow-xs transition-colors hover:border-[#B8CCE1] hover:bg-[#FFFDF8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para o Blog do Soninho</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] items-center rounded-xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-4 py-2 text-sm font-medium text-[#355779]/85 shadow-xs transition-colors hover:border-[#B8CCE1] hover:text-[#355779]"
          >
            Página inicial
          </button>
        </div>

        {/* Complete Article Card */}
        <article className="mt-6 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-10">
          <header className="border-b border-[#F2E9DD] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#355779]/80 sm:text-sm">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1
              className="font-display mt-3 text-2xl leading-tight font-semibold text-[#355779] sm:text-3xl lg:text-4xl"
              style={{textWrap: 'balance'}}
            >
              {article.title}
            </h1>
          </header>

          {article.image && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#F2E9DD]">
              <img
                src={article.image}
                alt={article.imageAlt}
                referrerPolicy="no-referrer"
                className={`aspect-[16/10] w-full object-cover ${article.imageClassName ?? ''}`}
              />
            </div>
          )}

          <div className="mt-7 space-y-6 text-base leading-relaxed text-[#355779]/90 sm:text-[1.0625rem]">
            <p className="text-lg leading-relaxed font-medium text-[#355779]">{article.intro}</p>

            {article.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            ))}

            <div className="rounded-2xl border border-[#F2E9DD] bg-[#F2E9DD]/45 p-5 sm:p-6">
              <h2 className="font-display text-base font-semibold text-[#355779] sm:text-lg">
                Pontos importantes para lembrar
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#355779]/90 sm:text-base">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#355779]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-[#F2E9DD] pt-4 text-xs leading-relaxed text-[#355779]/80 sm:text-sm">
              {article.sourceNote}
            </p>
          </div>

          <footer className="mt-8 flex flex-col gap-3 border-t border-[#F2E9DD] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onStartForm}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#355779] px-6 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
            >
              Quero orientação para minha família
            </button>

            <button
              type="button"
              onClick={onBackToBlog}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-5 py-2.5 text-sm font-semibold text-[#355779] transition-colors hover:bg-[#F2E9DD]/60"
            >
              Ver todos os artigos
            </button>
          </footer>
        </article>

        {/* Other Articles */}
        <div className="mt-12">
          <div className="rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-6 py-4 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs">
            <h2 className="font-display text-lg font-semibold text-[#355779] sm:text-xl">
              Outras leituras do Blog do Soninho
            </h2>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related, idx) => (
              <BlogArticleCard
                key={related.id}
                article={related}
                index={idx}
                onSelectArticle={onSelectArticle}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
