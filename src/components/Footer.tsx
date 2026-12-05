interface FooterProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenBlog: () => void;
  onOpenForm: () => void;
  onOpenPrivacy: () => void;
}

export function Footer({
  onNavigateHomeSection,
  onOpenBlog,
  onOpenForm,
  onOpenPrivacy,
}: FooterProps) {
  return (
    <footer className="relative z-10 border-t-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/92 py-12 backdrop-blur-xs sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/logo-meu-bebe-dorme.png"
              alt="Logo Meu Bebê Dorme"
              className="h-12 w-auto shrink-0 object-contain sm:h-14"
            />
            <div>
              <p className="font-brand text-2xl font-bold text-[#355779]">Meu Bebê Dorme</p>
              <p className="text-xs text-[#355779]/80">Consultoria do Sono Infantil</p>
            </div>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
            <button
              type="button"
              onClick={() => onNavigateHomeSection('inicio')}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('consultoria')}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Consultoria
            </button>
            <button
              type="button"
              onClick={onOpenForm}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Formulário
            </button>
            <button
              type="button"
              onClick={onOpenBlog}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Blog do Soninho
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('contato')}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Contato
            </button>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-medium text-[#355779] transition-colors hover:text-[#233C56]"
            >
              Política de privacidade
            </button>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#355779]/12 pt-6 text-xs leading-relaxed text-[#355779]/90 sm:flex sm:items-start sm:justify-between sm:gap-8">
          <p className="max-w-3xl">
            A Meu Bebê Dorme oferece orientação educativa sobre hábitos e organização da rotina do
            sono infantil. Não realiza diagnósticos, tratamentos ou prescrição médica. Questões de
            saúde devem ser avaliadas por profissionais habilitados.
          </p>
          <p className="mt-4 shrink-0 text-[#355779]/75 sm:mt-0">
            © {new Date().getFullYear()} Meu Bebê Dorme
          </p>
        </div>
      </div>
    </footer>
  );
}
