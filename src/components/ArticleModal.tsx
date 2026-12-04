import {useEffect} from 'react';
import {Check, X} from 'lucide-react';
import {BlogArticle} from '../data/blogArticles';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onStartForm: () => void;
}

export function ArticleModal({article, onClose, onStartForm}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#233C56]/45 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#355779]/15 bg-[#FFFDF8] p-6 shadow-xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#355779]/10 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#355779]/75">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h2
              id="article-modal-title"
              className="font-display mt-2 text-2xl leading-tight font-semibold text-[#233C56] sm:text-3xl"
            >
              {article.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#355779]/15 bg-[#FFFDF8] text-[#355779] transition-colors hover:bg-[#F2E9DD]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {article.image && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#355779]/10">
            <img
              src={article.image}
              alt={article.imageAlt}
              referrerPolicy="no-referrer"
              className={`aspect-[16/10] w-full object-cover ${article.imageClassName ?? ''}`}
            />
          </div>
        )}

        <div className="mt-6 space-y-6 text-base leading-relaxed text-[#233C56]/90">
          <p className="text-lg leading-relaxed text-[#355779]">{article.intro}</p>

          {article.sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#233C56]">
                {section.heading}
              </h3>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          ))}

          <div className="rounded-2xl border border-[#355779]/12 bg-[#F2E9DD]/55 p-5">
            <h3 className="font-display text-base font-semibold text-[#233C56]">
              Pontos importantes para lembrar
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#233C56]/90">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#355779]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-[#355779]/10 pt-4 text-xs leading-relaxed text-[#355779]/80">
            {article.sourceNote}
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-[#355779]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartForm();
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#355779] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
          >
            Quero orientação para minha família
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#355779]/20 px-5 py-2.5 text-sm font-semibold text-[#355779] transition-colors hover:bg-[#F2E9DD]/60"
          >
            Voltar às dicas
          </button>
        </div>
      </div>
    </div>
  );
}
