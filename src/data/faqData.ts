export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'idade-consultoria',
    question: 'A partir de qual idade posso procurar a consultoria?',
    answer:
      'As orientações podem ser buscadas desde a gestação ou nos primeiros meses de vida, com foco totalmente preventivo e educativo sobre ambiente seguro, sinais de sono e construção gradual de rotina. Para processos de reorganização mais estruturados da rotina, costumamos trabalhar respeitando a maturidade fisiológica de cada bebê — geralmente a partir dos 4 meses, sempre adaptando cada cuidado à fase em que a criança se encontra.'
  },
  {
    id: 'atendimento-online',
    question: 'O atendimento é totalmente online?',
    answer:
      'Sim. Todo o processo — desde o preenchimento do formulário inicial até a conversa por videochamada, a entrega do plano educativo personalizado e o acompanhamento individual — acontece de forma 100% online. Isso permite atender famílias com conforto, no horário mais viável e dentro da própria casa, onde a rotina realmente acontece.'
  },
  {
    id: 'como-funciona-acompanhamento',
    question: 'Como funciona o acompanhamento?',
    answer:
      'Após receberem o plano educativo personalizado na reunião online, os pais contam com suporte individual durante o período contratado (15 ou 21 dias) para tirar dúvidas, ajustar detalhes práticos da rotina e compartilhar como o bebê está reagindo às mudanças, sempre com acolhimento e dentro do escopo educativo da consultoria.'
  },
  {
    id: 'preciso-preencher-formulario',
    question: 'Preciso preencher um formulário?',
    answer:
      'Sim. O formulário inicial ("Conhecendo o soninho do seu bebê") reúne informações importantes sobre hábitos diurnos, sono noturno, ambiente, alimentação e expectativas da família. Ele serve como um levantamento educativo para que a conversa individual já comece personalizada e aproveite melhor o tempo dos responsáveis.'
  },
  {
    id: 'substitui-pediatra',
    question: 'A consultoria substitui o pediatra?',
    answer:
      'Não. A consultoria da Meu Bebê Dorme tem caráter exclusivamente educativo e orientativo sobre hábitos, ambiente e organização da rotina do sono. Não realizamos diagnósticos, tratamentos, exames ou prescrições médicas. Qualquer questão de saúde, ganho de peso, refluxo, alergias ou alteração respiratória deve ser avaliada pelo pediatra ou profissional de saúde habilitado.'
  },
  {
    id: 'dormir-noite-inteira',
    question: 'Todos os bebês precisam dormir a noite inteira?',
    answer:
      'Não. Despertar durante a madrugada faz parte do desenvolvimento fisiológico normal de bebês e crianças pequenas, seja por necessidade nutricional, conforto emocional ou maturação dos ciclos de sono. Nosso objetivo não é prometer noites sem nenhum despertar, mas ajudar a família a construir uma rotina mais previsível, segura e descansada para todos.'
  },
  {
    id: 'mamadas-noturnas',
    question: 'É possível respeitar as mamadas noturnas durante o acompanhamento?',
    answer:
      'Com certeza. Respeitamos integralmente o aleitamento materno em livre demanda, as orientações nutricionais do pediatra e as necessidades individuais de cada bebê. Organizar a rotina de descanso nunca significa ignorar sinais de fome ou interromper mamadas necessárias.'
  }
];
