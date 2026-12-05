import {MessageCircle} from 'lucide-react';

interface ContactSectionProps {
  onOpenWhatsApp: () => void;
  onStartForm: () => void;
}

export function ContactSection({onOpenWhatsApp, onStartForm}: ContactSectionProps) {
  return (
    <section id="contato" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-6 py-12 text-center shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:px-12 sm:py-16">
          {/* Subtle decorative moon & stars inside contact banner */}
          <svg
            aria-hidden="true"
            className="animate-twinkle mx-auto mb-4 h-7 w-7 text-[#F7D889]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
          </svg>

          <h2
            className="font-display mx-auto max-w-2xl text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Vamos conversar sobre o soninho do seu pequeno?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#355779]/90 sm:text-lg">
            Estamos aqui para conhecer sua família e entender como podemos ajudar a organizar a
            rotina de descanso do seu bebê.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-2xl bg-[#355779] px-8 py-3.5 text-base font-semibold text-[#FFFDF8] shadow-sm transition-all duration-150 hover:bg-[#294662] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Falar pelo WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={onStartForm}
              className="inline-flex min-h-[54px] items-center justify-center rounded-2xl border border-[#B8CCE1] bg-[#FFFDF8] px-6 py-3.5 text-sm font-semibold text-[#355779] transition-colors hover:border-[#355779]/45 hover:bg-[#F2E9DD]/60"
            >
              Preencher formulário inicial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
