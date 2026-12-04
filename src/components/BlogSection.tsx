import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {BLOG_ARTICLES, BlogArticle} from '../data/blogArticles';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
}

function ArticlePhoto({article}: {article: BlogArticle}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2E9DD]/50">
      <img
        src={article.image}
        alt={article.imageAlt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
          article.imageClassName ?? ''
        }`}
      />
    </div>
  );
}

export function BlogSection({onSelectArticle}: BlogSectionProps) {
  return (
    <section id="dicas" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium text-[#355779]/80">Blog · Dicas para os pais</p>
          <h2
            className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Leituras educativas para compreender o sono com mais leveza
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2B435C]">
            Artigos baseados em recomendações confiáveis de saúde infantil, sem fórmulas rígidas e
            respeitando o tempo de cada criança.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col justify-between rounded-2xl border border-[#B8CCE1]/60 bg-[#FFFDF8]/92 p-4 shadow-[0_6px_24px_rgba(53,87,121,0.06)] backdrop-blur-sm transition-colors duration-150 hover:border-[#355779]/35"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355779]"
                >
                  <ArticlePhoto article={article} />
                </button>

                <div className="mt-4 px-1">
                  <div className="flex items-center gap-2 text-xs text-[#355779]/75">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display mt-2 text-lg leading-snug font-semibold text-[#355779]">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="text-left transition-colors group-hover:text-[#233C56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#2B435C]">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#355779] transition-colors hover:text-[#233C56]"
                >
                  <span>Ler artigo completo</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
