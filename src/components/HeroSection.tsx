import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';

interface HeroSectionProps {
  onExploreConsultoria: () => void;
  onStartForm: () => void;
}

export function HeroSection({onExploreConsultoria, onStartForm}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8 lg:col-span-6 lg:p-9"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3.5">
              <img
                src="/images/logo-meu-bebe-dorme.png"
                alt="Logo Meu Bebê Dorme"
                className="h-14 w-auto shrink-0 object-contain sm:h-16"
              />
              <div>
                <p className="font-brand text-2xl font-bold text-[#355779] sm:text-[1.75rem]">
                  Meu Bebê Dorme
                </p>
                <p className="text-sm font-medium text-[#355779]/85">
                  Consultoria do Sono Infantil
                </p>
              </div>
            </div>

            <h1
              className="font-display text-3xl leading-[1.18] font-semibold tracking-normal text-[#355779] sm:text-4xl lg:text-[2.75rem]"
              style={{textWrap: 'balance'}}
            >
              Noites mais tranquilas começam com uma rotina acolhedora.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#355779]/90 sm:text-lg">
              Cada bebê tem seu próprio ritmo. Nossa consultoria ajuda famílias a compreenderem e
              organizarem a rotina de sono dos pequenos, respeitando suas necessidades e a realidade
              de cada família.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onStartForm}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#355779] px-6 py-3 text-sm font-semibold text-[#FFFDF8] shadow-sm transition-all duration-150 hover:bg-[#294662] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
              >
                <span>Quero organizar o sono do meu bebê</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onExploreConsultoria}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-6 py-3 text-sm font-semibold text-[#355779] shadow-[0_4px_14px_rgba(53,87,121,0.05)] transition-colors duration-150 hover:border-[#355779]/45 hover:bg-[#F2E9DD]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
              >
                Conheça nossa consultoria
              </button>
            </div>
          </motion.div>

          {/* Right Illustration Column */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="relative lg:col-span-6"
          >
            {/* Subtle decorative star & moon frame accents */}
            <svg
              aria-hidden="true"
              className="animate-twinkle absolute -top-3 right-8 z-10 h-6 w-6 text-[#F7D889]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7 12 1.5Z" />
            </svg>
            <svg
              aria-hidden="true"
              className="animate-float-gentle absolute -bottom-3 left-6 z-10 h-7 w-7 text-[#B8CCE1]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
            </svg>

            <div className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-2.5 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-3.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FFFDF8]">
                <img
                  src="/src/assets/images/photo_hero_nursery_1796409592746.jpg"
                  alt="Fotografia editorial de um bebê dormindo tranquilamente de barriga para cima em berço de madeira clara, com lençol de algodão branco quente, cortinas bege de linho e iluminação natural suave."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
