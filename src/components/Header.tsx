import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  activePage: 'home' | 'form';
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenForm: () => void;
}

const NAV_LINKS = [
  {label: 'Início', sectionId: 'inicio'},
  {label: 'A consultoria', sectionId: 'consultoria'},
  {label: 'Como funciona', sectionId: 'como-funciona'},
  {label: 'Serviços', sectionId: 'servicos'},
  {label: 'Dicas', sectionId: 'dicas'},
  {label: 'Contato', sectionId: 'contato'},
];

export function Header({activePage, onNavigateHomeSection, onOpenForm}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateHomeSection(sectionId);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onOpenForm();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#B8CCE1]/50 bg-[#FFFDF8]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355779]"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="font-brand text-2xl font-bold tracking-normal text-[#355779] sm:text-[1.65rem]">
            Meu Bebê Dorme
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.sectionId}
              type="button"
              onClick={() => handleNavClick(link.sectionId)}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#355779]/85 transition-colors duration-150 hover:text-[#355779] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355779]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-[#F7D889] transition-transform duration-200 group-hover:scale-x-100"
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleCtaClick}
            className={`hidden shrink-0 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779] sm:inline-flex ${
              activePage === 'form'
                ? 'bg-[#F7D889] text-[#233C56] shadow-sm'
                : 'bg-[#355779] text-[#FFFDF8] hover:bg-[#294561]'
            }`}
          >
            Quero uma consultoria
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#355779]/15 bg-[#FFFDF8] text-[#355779] transition-colors hover:bg-[#F2E9DD]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#355779]/10 bg-[#FFFDF8] px-4 pt-3 pb-5 lg:hidden">
          <nav aria-label="Menu para celular" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => handleNavClick(link.sectionId)}
                className="flex min-h-[44px] w-full items-center rounded-xl px-3.5 py-2.5 text-left text-base font-medium text-[#355779] transition-colors hover:bg-[#F2E9DD]/70"
              >
                {link.label}
              </button>
            ))}
            <div className="mt-3 pt-2 border-t border-[#355779]/10">
              <button
                type="button"
                onClick={handleCtaClick}
                className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#355779] px-5 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#294561]"
              >
                Quero uma consultoria
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
