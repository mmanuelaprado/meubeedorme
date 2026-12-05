import {motion} from 'motion/react';
import {ArrowRight, Check} from 'lucide-react';

interface ServicesSectionProps {
  onSelectPlan: (planLabel: string) => void;
}

const SERVICES = [
  {
    index: '01.',
    title: 'Avaliação da Rotina',
    description:
      'Levantamento dos hábitos atuais, horários, ambiente de descanso e dificuldades relatadas pelos responsáveis.',
    surface: 'bg-[#FFFDF8]/95 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs',
  },
  {
    index: '02.',
    title: 'Plano Personalizado',
    description:
      'Material educativo elaborado considerando a idade, a rotina e as necessidades relatadas pela família.',
    surface: 'bg-[#FFFDF8]/95 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs',
  },
  {
    index: '03.',
    title: 'Acompanhamento Individual',
    description:
      'Suporte online durante o período contratado para acompanhar a implementação das orientações e esclarecer dúvidas dentro do escopo da consultoria.',
    surface: 'bg-[#FFFDF8]/95 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs',
  },
];

const ACCOMPANIMENT_PLANS = [
  {
    duration: '15 dias',
    title: 'Acompanhamento de 15 dias',
    summary:
      'Indicado para famílias que desejam estruturar a rotina e contar com suporte próximo nas primeiras duas semanas de implementação.',
    includes: [
      'Avaliação completa pelo formulário inicial',
      'Reunião individual online para alinhamento',
      'Plano educativo personalizado por escrito',
      '15 dias de suporte online para dúvidas e ajustes',
    ],
  },
  {
    duration: '21 dias',
    title: 'Acompanhamento de 21 dias',
    summary:
      'Pensado para famílias que preferem um período estendido de acompanhamento para consolidar hábitos com mais calma.',
    includes: [
      'Avaliação completa pelo formulário inicial',
      'Reunião individual online para alinhamento',
      'Plano educativo personalizado por escrito',
      '21 dias de suporte online contínuo e acolhedor',
    ],
  },
];

export function ServicesSection({onSelectPlan}: ServicesSectionProps) {
  return (
    <section id="servicos" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-8">
          <p className="mb-3 text-sm font-medium text-[#355779]/80">Nossos serviços</p>
          <h2
            className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Orientação educativa em cada etapa do cuidado com o sono
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#355779]/90">
            Trabalhamos sem fórmulas prontas ou promessas irreais, oferecendo clareza e apoio
            respeitoso para a realidade da sua família.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.title}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className={`flex flex-col justify-between rounded-2xl border-[1.5px] border-[#F2E9DD] p-6 sm:p-7 ${service.surface}`}
            >
              <div>
                <p className="font-display text-sm font-semibold tracking-wide text-[#355779]/80 tabular-nums">
                  {service.index}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#355779]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#355779]/90 sm:text-base">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Accompaniment Options: 15 and 21 days */}
        <div className="mt-10 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/92 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F2E9DD] pb-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                Opções de acompanhamento individual
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#355779]/90 sm:text-base">
                Todos os formatos incluem a avaliação inicial, a conversa online e o plano educativo
                personalizado, variando o tempo de suporte diário.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {ACCOMPANIMENT_PLANS.map((plan) => (
              <div
                key={plan.duration}
                className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8] p-6 shadow-[0_6px_20px_rgba(53,87,121,0.06)] sm:p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-lg font-semibold text-[#355779] sm:text-xl">
                      {plan.title}
                    </h4>
                    <span className="font-display rounded-lg bg-[#B8CCE1]/30 px-2.5 py-0.5 text-sm font-semibold text-[#355779] tabular-nums">
                      {plan.duration}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#355779]/85">
                    {plan.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#F2E9DD] pt-5">
                    {plan.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#355779]/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#355779]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#355779] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors duration-150 hover:bg-[#284461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
                  >
                    <span>Iniciar formulário ({plan.duration})</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
