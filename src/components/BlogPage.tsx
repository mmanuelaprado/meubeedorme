import {useMemo, useState} from 'react';
import {ArrowLeft, BookOpen, Search, X} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategory,
} from '../data/blogArticles';
import {BlogArticleCard} from './BlogArticleCard';

interface BlogPageProps {
  onSelectArticle: (article: BlogArticle) => void;
  onBackHome: () => void;
  onStartForm: () => void;
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function BlogPage({onSelectArticle, onBackHome, onStartForm}: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategory>('all');

  const filteredArticles = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery.trim());

    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.filterCategories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableContent = normalizeText(
        [
          article.title,
          article.category,
          article.excerpt,
          article.intro,
          ...article.sections.flatMap((sec) => [sec.heading, ...sec.paragraphs]),
          ...article.keyTakeaways,
        ].join(' ')
      );

      return searchableContent.includes(normalizedQuery);
    });
  }, [searchQuery, selectedCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-4 py-2 text-sm font-semibold text-[#355779] shadow-xs transition-colors hover:border-[#B8CCE1] hover:bg-[#FFFDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar para a página inicial</span>
        </button>

        {/* Blog Header Card */}
        <div className="mt-5 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8 lg:p-10">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#355779]/80">
            <BookOpen className="h-4 w-4 shrink-0 text-[#355779]" aria-hidden="true" />
            <span>Área exclusiva de conteúdos educativos</span>
          </div>

          <h1
            className="font-display mt-2 text-3xl font-semibold tracking-normal text-[#355779] sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Blog do Soninho
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#355779]/90 sm:text-lg">
            Artigos educativos sobre rotina de sono infantil, sonecas, despertares noturnos,
            hábitos acolhedores e ambiente seguro, respeitando o tempo e as necessidades de cada
            família.
          </p>
        </div>

        {/* Search and Category Filters Card */}
        <div className="mt-6 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-5 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-7">
          <div className="flex flex-col gap-5">
            {/* Search Input */}
            <div>
              <label htmlFor="blog-search" className="block text-sm font-semibold text-[#355779]">
                Buscar artigos
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#355779]/65"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Digite um tema, palavra-chave ou dúvida (ex.: sonecas, ritual, berço)..."
                  className="w-full rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] py-3 pr-10 pl-10 text-sm text-[#355779] placeholder:text-[#355779]/50 focus:border-[#355779] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpar busca"
                    className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#355779]/70 transition-colors hover:bg-[#F2E9DD]/60 hover:text-[#355779]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div>
              <p className="text-sm font-semibold text-[#355779]">Filtrar por categoria</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedCategory === 'all'
                      ? 'border-[#355779] bg-[#355779] text-[#FFFDF8]'
                      : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1] hover:bg-[#F2E9DD]/45'
                  }`}
                >
                  Todas as categorias
                </button>

                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? 'border-[#355779] bg-[#355779] text-[#FFFDF8]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1] hover:bg-[#F2E9DD]/45'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Count & Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F2E9DD] pt-4 text-xs text-[#355779]/85 sm:text-sm">
              <span className="tabular-nums">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}
              </span>

              {(searchQuery || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="font-semibold text-[#355779] underline decoration-[#B8CCE1] underline-offset-4 hover:decoration-[#355779]"
                >
                  Limpar busca e filtros
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <BlogArticleCard
                key={article.id}
                article={article}
                index={index}
                onSelectArticle={onSelectArticle}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-8 text-center shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-10">
            <h2 className="font-display text-xl font-semibold text-[#355779]">
              Nenhum artigo encontrado para essa busca
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#355779]/85">
              Tente buscar por outro termo ou selecione outra categoria para explorar os conteúdos
              do Blog do Soninho.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#355779] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
            >
              Ver todos os artigos
            </button>
          </div>
        )}

        {/* Supportive Bottom CTA Card */}
        <div className="mt-12 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                Deseja orientação individualizada para a rotina do seu bebê?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#355779]/90 sm:text-base">
                Preencha o formulário inicial para conhecermos os hábitos e a realidade da sua
                família com acolhimento.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartForm}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl bg-[#355779] px-6 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
            >
              Quero uma consultoria
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
