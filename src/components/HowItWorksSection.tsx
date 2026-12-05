import {motion} from 'motion/react';
import {BookOpenCheck, ClipboardList, MessageCircleHeart, Video} from 'lucide-react';

interface HowItWorksSectionProps {
  onStartForm: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Formulário Inicial',
    description:
      'Os responsáveis preenchem o formulário sobre a rotina e os hábitos de sono.',
    icon: ClipboardList,
    tone: 'bg-[#B8CCE1]/40 text-[#355779]',
  },
  {
    number: '02',
    title: 'Conversa Individual',
    description:
      'Realizamos uma reunião online para conhecer melhor a realidade da família.',
    icon: Video,
    tone: 'bg-[#F7D889]/65 text-[#355779]',
  },
  {
    number: '03',
    title: 'Plano Educativo',
    description:
      'A família recebe orientações personalizadas sobre organização da rotina.',
    icon: BookOpenCheck,
    tone: 'bg-[#E8E3EF]/90 text-[#355779]',
  },
  {
    number: '04',
    title: 'Acompanhamento',
    description:
      'Acompanhamos a implementação das orientações durante o período contratado.',
    icon: MessageCircleHeart,
    tone: 'bg-[#F2E9DD] text-[#355779]',
  },
];

export function HowItWorksSection({onStartForm}: HowItWorksSectionProps) {
  return (
    <section
      id="como-funciona"
      className="border-y border-[#B8CCE1]/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#355779]/80">Como funciona</p>
            <h2
              className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Um caminho claro, acolhedor e organizado em quatro etapas
            </h2>
          </div>

          <button
            type="button"
            onClick={onStartForm}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-5 py-2.5 text-sm font-semibold text-[#355779] shadow-[0_4px_14px_rgba(53,87,121,0.05)] transition-colors hover:border-[#355779]/45 hover:bg-[#F2E9DD]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
          >
            Preencher formulário inicial
          </button>
        </div>

        {/* Illustrated 4-step timeline */}
        <div className="relative mt-10">
          {/* Desktop connecting celestial hairline */}
          <div
            aria-hidden="true"
            className="absolute top-11 right-12 left-12 hidden h-px bg-[#B8CCE1] lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1]}}
                  className="relative flex flex-col rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${step.tone}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-2xl font-semibold text-[#355779]/40 tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-semibold text-[#355779]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#355779]/90">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
