import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {BlogArticle} from '../data/blogArticles';

interface BlogArticleCardProps {
  article: BlogArticle;
  index?: number;
  onSelectArticle: (article: BlogArticle) => void;
}

export function BlogArticleCard({article, index = 0, onSelectArticle}: BlogArticleCardProps) {
  return (
    <motion.article
      initial={{opacity: 0, y: 14}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1]}}
      className="group flex flex-col justify-between rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-5 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs transition-colors duration-150 hover:border-[#B8CCE1]"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelectArticle(article)}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355779]"
        >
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
        </button>

        <div className="mt-4 px-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#355779]/80">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="font-display mt-2 text-lg leading-snug font-semibold text-[#355779]">
            <button
              type="button"
              onClick={() => onSelectArticle(article)}
              className="text-left transition-colors group-hover:text-[#284461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
            >
              {article.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#355779]/85">{article.excerpt}</p>
        </div>
      </div>

      <div className="mt-5 px-1 pb-1">
        <button
          type="button"
          onClick={() => onSelectArticle(article)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-4 py-2 text-sm font-semibold text-[#355779] transition-colors hover:border-[#355779]/45 hover:bg-[#F2E9DD]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
        >
          <span>Ler artigo</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
