export const BLOG_CATEGORIES = [
  'Rotina de sono infantil',
  'Sonecas e cochilos',
  'Despertares noturnos',
  'Hábitos e associações de sono',
  'Ambiente e sono seguro',
  'Desenvolvimento e sono do bebê',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogArticle {
  id: string;
  title: string;
  category: BlogCategory;
  filterCategories: BlogCategory[];
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
  sourceNote: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'rotina-de-sonecas',
    title: 'Como organizar a rotina de sonecas?',
    category: 'Sonecas e cochilos',
    filterCategories: ['Sonecas e cochilos', 'Rotina de sono infantil'],
    readTime: '4 min de leitura',
    excerpt:
      'Entenda como observar os intervalos de vigília e respeitar o ritmo de cada fase sem depender de horários rígidos.',
    image: '/src/assets/images/photo_blog_naps_1796409593816.jpg',
    imageAlt: 'Quarto de bebê iluminado pela luz natural da manhã com berço de madeira clara e cortinas de linho bege.',
    intro:
      'As sonecas têm um papel essencial no desenvolvimento neurológico, na regulação emocional e até na qualidade do descanso noturno do bebê. Porém, tentar encaixar a criança em tabelas rígidas de horários costuma gerar frustração para os pais.',
    sections: [
      {
        heading: 'Ritmo biológico antes do relógio',
        paragraphs: [
          'Nos primeiros meses de vida, o relógio biológico (ritmo circadiano) ainda está em amadurecimento. Em vez de buscar horários idênticos todos os dias, vale observar a duração aproximada em que seu bebê permanece desperto confortavelmente entre um descanso e outro.',
          'Conforme o bebê cresce, esses intervalos de vigília aumentam gradualmente e a quantidade de sonecas diurnas tende a diminuir de forma natural.'
        ]
      },
      {
        heading: 'Previsibilidade gentil ao longo do dia',
        paragraphs: [
          'Uma rotina previsível não significa cronograma engessado. Sequências simples — como acordar, alimentar-se, brincar com estímulos adequados e desacelerar antes da soneca — ajudam o bebê a antecipar o que vem a seguir com segurança.',
          'Também é comum que algumas sonecas sejam mais curtas (entre 30 e 45 minutos) em certas fases do desenvolvimento, pois a consolidação dos ciclos diurnos acontece progressivamente.'
        ]
      }
    ],
    keyTakeaways: [
      'Observe os sinais individuais do seu bebê em conjunto com o tempo em que ele está acordado.',
      'Evite comparar a duração das sonecas do seu filho com a de outras crianças da mesma idade.',
      'Garanta exposição à luz natural pela manhã para apoiar a regulação do ciclo dia e noite.'
    ],
    sourceNote:
      'Conteúdo educativo alinhado às recomendações gerais da Sociedade Brasileira de Pediatria (SBP) e da American Academy of Pediatrics (AAP) sobre desenvolvimento do sono infantil.'
  },
  {
    id: 'por-que-acorda-tantas-vezes',
    title: 'Por que meu bebê acorda tantas vezes?',
    category: 'Despertares noturnos',
    filterCategories: ['Despertares noturnos', 'Desenvolvimento e sono do bebê'],
    readTime: '5 min de leitura',
    excerpt:
      'Compreenda a arquitetura do sono infantil, a necessidade de alimentação, o conforto emocional e os saltos do desenvolvimento.',
    image: '/src/assets/images/photo_hero_nursery_1796409592746.jpg',
    imageAlt: 'Bebê descansando tranquilamente em berço de madeira clara com roupa em tricô azul serenity.',
    imageClassName: 'object-center scale-[1.06]',
    intro:
      'Despertar durante a noite é um comportamento fisiológico e esperado nos primeiros anos de vida. A forma como o bebê dorme é diferente da do adulto, e entender essa diferença traz mais tranquilidade para a família.',
    sections: [
      {
        heading: 'Ciclos de sono mais curtos e sono ativo',
        paragraphs: [
          'Os ciclos de sono de um bebê duram em média de 45 a 60 minutos, enquanto os de um adulto duram cerca de 90 minutos. Entre um ciclo e outro, ocorrem microdespertares naturais — momentos em que o bebê verifica se está seguro, aquecido e confortável.',
          'Além disso, recém-nascidos passam cerca de metade do tempo dormindo em fase de sono ativo (REM), na qual se mexem, emitem pequenos sons e despertam com mais facilidade.'
        ]
      },
      {
        heading: 'Fome, conforto e fases de desenvolvimento',
        paragraphs: [
          'Especialmente nos primeiros meses, o estômago pequeno demanda mamadas frequentes, inclusive durante a madrugada. Desconfortos físicos — como calor, frio, fralda incômoda, nascimento de dentes ou resfriados — também aumentam os despertares.',
          'Aquisições motoras (como rolar, sentar ou engatinhar) e mudanças na rotina familiar costumam provocar períodos passageiros de maior fragmentação do sono. Quando houver despertares acompanhados de choro intenso persistente ou sinais respiratórios, a avaliação do pediatra é indispensável.'
        ]
      }
    ],
    keyTakeaways: [
      'Despertar à noite faz parte da proteção biológica e da fisiologia do bebê.',
      'Não existe uma idade fixa em que toda criança passa a dormir a noite inteira sem interrupções.',
      'Avalie sempre conforto térmico, alimentação e sinais de bem-estar físico junto ao pediatra.'
    ],
    sourceNote:
      'Baseado em evidências sobre arquitetura do sono na primeira infância (AAP / SBP). Conteúdo informativo que não substitui avaliação médica.'
  },
  {
    id: 'ritual-antes-de-dormir',
    title: 'Como criar um ritual antes de dormir?',
    category: 'Rotina de sono infantil',
    filterCategories: ['Rotina de sono infantil', 'Hábitos e associações de sono'],
    readTime: '4 min de leitura',
    excerpt:
      'Pequenos gestos repetidos com calma ajudam a sinalizar ao corpo e às emoções do bebê que a noite está chegando.',
    image: '/src/assets/images/photo_blog_ritual_1796409594880.jpg',
    imageAlt: 'Mãos maternas dobrando manta de algodão bege ao lado de livro aberto e abajur amarelo suave em quarto acolhedor.',
    intro:
      'Um ritual noturno não precisa ser longo nem complexo. Na verdade, sua força está na simplicidade, no afeto e na repetição tranquila de passos que funcionam dentro da realidade da sua casa.',
    sections: [
      {
        heading: 'Desacelerando os estímulos aos poucos',
        paragraphs: [
          'Cerca de 30 a 45 minutos antes do horário habitual de descanso, procure reduzir luzes intensas, telas e brincadeiras agitadas. A penumbra estimula a produção natural de melatonina e prepara o sistema nervoso para o relaxamento.',
          'Passos simples como um banho morno relaxante, massagem suave com toque acolhedor, colocação do pijama em um ambiente calmo e uma história curta ou canção de ninar cumprem muito bem esse papel.'
        ]
      },
      {
        heading: 'Coerência com a rotina da família',
        paragraphs: [
          'Escolha uma sequência que os cuidadores consigam manter na maior parte dos dias, mesmo quando a rotina estiver corrida. Um ritual de 15 a 30 minutos feito com presença e calma vale muito mais do que um roteiro longo que gera estresse.'
        ]
      }
    ],
    keyTakeaways: [
      'Mantenha a sequência semelhante todas as noites para criar previsibilidade.',
      'Evite exposição a telas nas horas que antecedem o sono.',
      'Use voz suave, iluminação baixa e contato acolhedor durante o preparo.'
    ],
    sourceNote:
      'Orientações educativas sobre higiene do sono infantil (Sociedade Brasileira de Pediatria).'
  },
  {
    id: 'ambiente-de-sono',
    title: 'O que é importante no ambiente de sono?',
    category: 'Ambiente e sono seguro',
    filterCategories: ['Ambiente e sono seguro'],
    readTime: '4 min de leitura',
    excerpt:
      'Iluminação, temperatura agradável e controle de ruídos favorecem um descanso contínuo e confortável para o pequeno.',
    image: '/src/assets/images/photo_blog_environment_1796409594579.jpg',
    imageAlt: 'Ambiente tranquilo de quarto infantil ao entardecer com parede azul serenity, berço de madeira e iluminação indireta suave.',
    intro:
      'O espaço onde o bebê dorme comunica descanso ao organismo. Pequenos ajustes no quarto contribuem tanto para a tranquilidade quanto para a segurança do sono.',
    sections: [
      {
        heading: 'Iluminação e ritmo circadiano',
        paragraphs: [
          'Durante a noite, manter o quarto bem escuro ou com uma luz indireta muito suave e quente apenas para os cuidados noturnos ajuda o cérebro a diferenciar claramente o dia da noite.',
          'Durante o dia, não é obrigatório deixar o quarto em escuridão total para recém-nascidos, embora diminuir a claridade excessiva possa auxiliar bebês mais velhos que se distraem facilmente com o ambiente.'
        ]
      },
      {
        heading: 'Temperatura e conforto acústico',
        paragraphs: [
          'O conforto térmico é fundamental: ambientes muito quentes aumentam o desconforto e representam fator de risco no sono infantil. Prefira roupas leves em camadas adequadas ao clima e boa ventilação, sem correntes de vento diretas.',
          'Se a casa tiver ruídos repentinos, sons suaves e constantes em volume baixo e seguro (longe do berço) podem ajudar a atenuar barulhos externos sem sobrecarregar a audição do bebê.'
        ]
      }
    ],
    keyTakeaways: [
      'Evite excesso de agasalhos e cobertas pesadas; cheque a temperatura na nuca ou no peito do bebê.',
      'Mantenha iluminação amena e evite luzes brancas ou azuladas durante as mamadas noturnas.',
      'Organize o espaço pensando primeiro na segurança e na praticidade para quem cuida.'
    ],
    sourceNote:
      'Referências educativas de higiene do sono e segurança ambiental (AAP / SBP).'
  },
  {
    id: 'sinais-de-sono',
    title: 'Como identificar os sinais de sono?',
    category: 'Hábitos e associações de sono',
    filterCategories: ['Hábitos e associações de sono', 'Desenvolvimento e sono do bebê'],
    readTime: '3 min de leitura',
    excerpt:
      'Aprender a reconhecer os primeiros indícios de cansaço evita que o bebê entre em exaustão e tenha mais dificuldade para relaxar.',
    image: '/src/assets/images/photo_about_nursery_1796409593522.jpg',
    imageAlt: 'Poltrona de amamentação bege com almofada amarelo suave e berço de madeira clara em quarto calmo.',
    imageClassName: 'object-left',
    intro:
      'Muitas vezes, quando o bebê já está chorando intensamente ou muito agitado, o momento mais tranquilo para iniciar a desaceleração já passou. Observar os sinais precoces faz grande diferença.',
    sections: [
      {
        heading: 'Os sinais sutis iniciais',
        paragraphs: [
          'Antes do choro aparecer, o bebê costuma dar pistas delicadas de que está precisando descansar: olhar mais distante ou fixo, menor interesse por brinquedos, movimentos mais lentos, bocejos discretos ou sobrancelhas levemente avermelhadas.',
          'Alguns bebês também levam a mão à orelha, esfregam os olhinhos ou buscam mais aconchego no colo do cuidador.'
        ]
      },
      {
        heading: 'Quando o cansaço passa do ponto',
        paragraphs: [
          'Se o cansaço se acumula, o organismo libera hormônios de alerta (como adrenalina e cortisol) para tentar manter a criança acordada. Isso explica por que um bebê exausto às vezes parece agitado e luta para adormecer.',
          'Ao notar os primeiros sinais, iniciar a transição para um ambiente mais calmo facilita um adormecer mais sereno.'
        ]
      }
    ],
    keyTakeaways: [
      'Olhar vago, bocejos leves e perda de interesse nas brincadeiras são sinais iniciais valiosos.',
      'Respeitar a janela de conforto evita o efeito "vulcão" do cansaço acumulado.',
      'Cada bebê expressa seus sinais de um jeito próprio — a observação diária é a melhor guia.'
    ],
    sourceNote:
      'Conteúdo educativo sobre autorregulação e comunicação não verbal na primeira infância.'
  },
  {
    id: 'sono-seguro',
    title: 'Sono seguro: cuidados importantes para o bebê',
    category: 'Ambiente e sono seguro',
    filterCategories: ['Ambiente e sono seguro'],
    readTime: '5 min de leitura',
    excerpt:
      'Conheça as recomendações essenciais de órgãos pediátricos para manter o espaço de sono protegido em todos os descansos.',
    image: '/src/assets/images/photo_blog_safe_sleep_1796409595175.jpg',
    imageAlt: 'Bebê dormindo de barriga para cima em saco de dormir azul serenity sobre colchão firme e berço completamente livre de objetos soltos.',
    intro:
      'Antes de qualquer ajuste de horários ou rotina, a segurança do sono é a prioridade absoluta. Diretrizes internacionais e da Sociedade Brasileira de Pediatria apontam medidas simples que protegem o bebê de forma comprovada.',
    sections: [
      {
        heading: 'Posição e superfície adequadas',
        paragraphs: [
          'Todo bebê saudável deve ser colocado para dormir sempre de barriga para cima (decúbito dorsal), tanto nas sonecas diurnas quanto no sono noturno, até completar 1 ano de idade — salvo recomendação médica específica em contrário.',
          'A superfície de sono precisa ser firme, plana e coberta apenas com lençol bem ajustado. Sofás, poltronas e superfícies muito macias não são seguros para o bebê dormir.'
        ]
      },
      {
        heading: 'Berço livre e quarto compartilhado',
        paragraphs: [
          'O interior do berço deve permanecer completamente livre de travesseiros, almofadas, protetores acolchoados de grade, naninhas grandes, pelúcias e mantas soltas. Para aquecer nos dias frios, o saco de dormir vestível em tamanho adequado costuma ser uma alternativa segura.',
          'A Academia Americana de Pediatria recomenda que o bebê durma no quarto dos pais, porém em sua própria superfície segura (berço ou moisés certificado), pelo menos nos primeiros 6 meses de vida. Mantenha também o ambiente livre de fumaça de cigarro e evite o superaquecimento.'
        ]
      }
    ],
    keyTakeaways: [
      'Sempre de barriga para cima, em colchão firme e plano.',
      'Berço limpo: zero travesseiros, protetores de berço, mantas soltas ou bichinhos dentro do berço.',
      'Compartilhar o quarto (cada um em sua superfície) reduz riscos e facilita os cuidados noturnos.'
    ],
    sourceNote:
      'Recomendações oficiais da Sociedade Brasileira de Pediatria (SBP) e American Academy of Pediatrics (AAP). Em caso de dúvidas clínicas, consulte sempre o pediatra.'
  }
];
