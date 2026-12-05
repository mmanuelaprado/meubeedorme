import {motion} from 'motion/react';
import {CalendarHeart, Compass, HeartHandshake} from 'lucide-react';

const BENEFITS = [
  {
    title: 'Rotina mais organizada',
    description:
      'Compreensão prática das janelas de vigília, sonecas e transições suaves para o descanso noturno.',
    icon: CalendarHeart,
  },
  {
    title: 'Orientação individualizada',
    description:
      'Cada plano considera a idade do bebê, os hábitos da casa, a alimentação e os limites da família.',
    icon: Compass,
  },
  {
    title: 'Acompanhamento acolhedor',
    description:
      'Escuta atenta e suporte respeitoso durante a implementação das mudanças, sem julgamentos.',
    icon: HeartHandshake,
  },
];

export function AboutSection() {
  return (
    <section
      id="consultoria"
      className="border-t border-[#B8CCE1]/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Illustration Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <div className="h-full overflow-hidden rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-2.5 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F2E9DD]/40 lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <img
                  src="/src/assets/images/photo_about_nursery_1796409593522.jpg"
                  alt="Fotografia editorial de um quarto de bebê elegante com berço de madeira clara, parede em azul serenity, poltrona bege com manta natural e almofada amarelo suave sob luz natural."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Benefits Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="order-1 flex flex-col justify-center rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8 lg:order-2 lg:col-span-7"
          >
            <p className="mb-3 text-sm font-medium text-[#355779]/80">Sobre a consultoria</p>

            <h2
              className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Mais tranquilidade para o bebê. Mais acolhimento para a família.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#355779]/90">
              <p>
                A chegada de um bebê transforma a rotina de toda a família. As noites interrompidas,
                as sonecas curtas e a dificuldade para estabelecer horários podem deixar os pais
                exaustos.
              </p>
              <p>
                A Consultoria Meu Bebê Dorme oferece orientação educativa para ajudar os
                responsáveis a compreenderem os hábitos de sono da criança e estruturarem uma
                rotina mais organizada, respeitosa e compatível com a realidade familiar.
              </p>
            </div>

            <div className="mt-8 grid gap-5 border-t border-[#F2E9DD] pt-7 sm:grid-cols-3">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="space-y-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8E3EF] text-[#355779]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#355779]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#355779]/85">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
