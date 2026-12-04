import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/faqData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="perguntas-frequentes"
      className="border-t border-[#B8CCE1]/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium text-[#355779]/80">Perguntas frequentes</p>
          <h2
            className="font-display text-2xl leading-tight font-semibold tracking-normal text-[#355779] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Dúvidas comuns sobre a consultoria educativa
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2B435C]">
            A consultoria oferece orientação educativa sobre rotina e hábitos de sono infantil, não
            substituindo a avaliação médica ou o acompanhamento do pediatra.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#B8CCE1]/50 rounded-3xl border border-[#B8CCE1]/60 bg-[#FFFDF8]/92 shadow-[0_6px_24px_rgba(53,87,121,0.06)] backdrop-blur-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779]"
                >
                  <span className="font-display text-base font-semibold text-[#355779] sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#355779] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-4 text-sm leading-relaxed text-[#2B435C] sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
