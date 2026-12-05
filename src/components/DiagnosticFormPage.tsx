import {useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Info,
  Lock,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

interface DiagnosticFormPageProps {
  initialPlan?: string;
  onBackHome: () => void;
  onOpenPrivacy: () => void;
  onOpenWhatsApp: (customMessage?: string) => void;
}

interface FormState {
  // Preferência opcional
  preferredPlan: string;

  // Etapa 1 – Dados Básicos e Saúde
  caregiverNames: string;
  babyName: string;
  birthDate: string;
  premature: 'nao' | 'sim' | '';
  prematureWeeks: string;
  healthCondition: 'nao' | 'sim' | '';
  healthConditionDetails: string;
  medications: 'nao' | 'sim' | '';
  medicationsDetails: string;
  pediatricGrowthCheck: string;

  // Etapa 2 – Alimentação e Rotina Diurna
  feedingType: string;
  morningWakeTime: string;
  daytimeNapsCountDuration: string;
  daytimeSleepHowWhere: string;
  daytimeCaregiver: string;

  // Etapa 3 – Sono Noturno e Ambiente
  nightSleepPlace: string;
  nightSleepPlaceOther: string;
  roomEnvironment: string;
  bedtimeRitual: string;
  bedtimeHour: string;
  sleepAssociations: string;
  nightWakingsCount: string;
  // Segurança do ambiente e sinais clínicos
  sleepPosition: string;
  sleepSurface: string;
  cribObjects: string;
  respiratoryOrClinicalSigns: 'nao' | 'sim' | '';
  respiratorySignsDetails: string;

  // Etapa 4 – Expectativas da Família
  fatigueLevel: string;
  mainGoal: string;
  boundaries: string;
  additionalNotes: string;
  whatsappAuthorized: boolean;
  whatsappContact: string;
  privacyConsent: boolean;
}

const INITIAL_FORM_STATE: FormState = {
  preferredPlan: 'A decidir na conversa individual',
  caregiverNames: '',
  babyName: '',
  birthDate: '',
  premature: '',
  prematureWeeks: '',
  healthCondition: '',
  healthConditionDetails: '',
  medications: '',
  medicationsDetails: '',
  pediatricGrowthCheck: '',
  feedingType: '',
  morningWakeTime: '',
  daytimeNapsCountDuration: '',
  daytimeSleepHowWhere: '',
  daytimeCaregiver: '',
  nightSleepPlace: '',
  nightSleepPlaceOther: '',
  roomEnvironment: '',
  bedtimeRitual: '',
  bedtimeHour: '',
  sleepAssociations: '',
  nightWakingsCount: '',
  sleepPosition: '',
  sleepSurface: '',
  cribObjects: '',
  respiratoryOrClinicalSigns: '',
  respiratorySignsDetails: '',
  fatigueLevel: '',
  mainGoal: '',
  boundaries: '',
  additionalNotes: '',
  whatsappAuthorized: false,
  whatsappContact: '',
  privacyConsent: false,
};

const STEP_META = [
  {number: 1, title: 'Dados básicos e saúde'},
  {number: 2, title: 'Alimentação e rotina diurna'},
  {number: 3, title: 'Sono noturno e ambiente'},
  {number: 4, title: 'Expectativas da família'},
];

const FEEDING_OPTIONS = [
  'Aleitamento materno exclusivo',
  'Fórmula infantil',
  'Aleitamento misto',
  'Introdução alimentar iniciada',
];

const SLEEP_PLACE_OPTIONS = [
  'Berço no próprio quarto',
  'Berço no quarto dos pais',
  'Cama compartilhada',
  'Outro',
];

const FATIGUE_OPTIONS = [
  '1 – Leve (cansados, mas conseguindo lidar com a rotina)',
  '2 – Moderado (cansaço perceptível no dia a dia)',
  '3 – Elevado (impactando disposição e descanso da família)',
  '4 – Muito intenso (noites bem difíceis para todos)',
  '5 – Exaustão (família no limite e precisando de apoio urgente)',
];

export function DiagnosticFormPage({
  initialPlan,
  onBackHome,
  onOpenPrivacy,
  onOpenWhatsApp,
}: DiagnosticFormPageProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormState>(() => ({
    ...INITIAL_FORM_STATE,
    preferredPlan: initialPlan || INITIAL_FORM_STATE.preferredPlan,
  }));
  const [stepErrors, setStepErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormData((prev) => ({...prev, [field]: value}));
    if (stepErrors.length > 0) {
      setStepErrors([]);
    }
  };

  const validateCurrentStep = (targetStep: number): string[] => {
    const errors: string[] = [];

    if (targetStep === 1) {
      if (!formData.caregiverNames.trim()) {
        errors.push('Informe o nome completo dos pais ou cuidadores.');
      }
      if (!formData.babyName.trim()) {
        errors.push('Informe o nome do bebê.');
      }
      if (!formData.birthDate) {
        errors.push('Informe a data de nascimento do bebê.');
      }
      if (!formData.premature) {
        errors.push('Informe se o bebê nasceu prematuro.');
      } else if (formData.premature === 'sim' && !formData.prematureWeeks.trim()) {
        errors.push('Informe com quantas semanas o bebê nasceu.');
      }
      if (!formData.healthCondition) {
        errors.push('Informe se há alguma condição de saúde diagnosticada ou em investigação.');
      }
      if (!formData.medications) {
        errors.push('Informe se o bebê utiliza medicamentos ou vitaminas.');
      }
      if (!formData.pediatricGrowthCheck) {
        errors.push('Informe sobre a avaliação recente do crescimento e ganho de peso pelo pediatra.');
      }
    }

    if (targetStep === 2) {
      if (!formData.feedingType) {
        errors.push('Selecione como está a alimentação atual do bebê.');
      }
      if (!formData.morningWakeTime.trim()) {
        errors.push('Informe o horário habitual em que o bebê acorda pela manhã.');
      }
      if (!formData.daytimeNapsCountDuration.trim()) {
        errors.push('Descreva quantas sonecas o bebê realiza e quanto tempo costumam durar.');
      }
      if (!formData.daytimeSleepHowWhere.trim()) {
        errors.push('Informe como e onde o bebê dorme durante o dia.');
      }
      if (!formData.daytimeCaregiver.trim()) {
        errors.push('Informe quem cuida do bebê durante o dia.');
      }
    }

    if (targetStep === 3) {
      if (!formData.nightSleepPlace) {
        errors.push('Selecione onde o bebê dorme à noite.');
      } else if (formData.nightSleepPlace === 'Outro' && !formData.nightSleepPlaceOther.trim()) {
        errors.push('Especifique o local onde o bebê dorme.');
      }
      if (!formData.roomEnvironment.trim()) {
        errors.push('Descreva como é o ambiente do quarto.');
      }
      if (!formData.bedtimeRitual.trim()) {
        errors.push('Informe se existe algum ritual antes de dormir.');
      }
      if (!formData.bedtimeHour.trim()) {
        errors.push('Informe o horário em que o bebê costuma adormecer.');
      }
      if (!formData.sleepAssociations.trim()) {
        errors.push('Descreva o que o bebê precisa para conseguir adormecer.');
      }
      if (!formData.nightWakingsCount.trim()) {
        errors.push('Informe quantas vezes o bebê costuma acordar durante a madrugada.');
      }
      if (!formData.sleepPosition || !formData.sleepSurface || !formData.cribObjects) {
        errors.push(
          'Preencha as informações de segurança do ambiente (posição, superfície e objetos).'
        );
      }
      if (!formData.respiratoryOrClinicalSigns) {
        errors.push(
          'Informe se há sinais respiratórios ou outros sintomas que mereçam atenção pediátrica.'
        );
      }
    }

    if (targetStep === 4) {
      if (!formData.fatigueLevel) {
        errors.push('Selecione como está o nível de cansaço da família.');
      }
      if (!formData.mainGoal.trim()) {
        errors.push('Descreva o principal objetivo dos responsáveis.');
      }
      if (!formData.boundaries.trim()) {
        errors.push('Informe o que não gostariam de fazer durante o processo.');
      }
      if (formData.whatsappAuthorized) {
        const digits = formData.whatsappContact.replace(/\D/g, '');
        if (digits.length < 10) {
          errors.push('Informe um número de WhatsApp válido com DDD para contato.');
        }
      }
      if (!formData.privacyConsent) {
        errors.push(
          'É necessário confirmar o consentimento específico para o tratamento educativo das informações.'
        );
      }
    }

    return errors;
  };

  const handleNext = () => {
    const errors = validateCurrentStep(step);
    if (errors.length > 0) {
      setStepErrors(errors);
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    setStepErrors([]);
    setStep((prev) => Math.min(4, prev + 1));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handlePrevious = () => {
    setStepErrors([]);
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateCurrentStep(4);
    if (errors.length > 0) {
      setStepErrors(errors);
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    setStepErrors([]);
    setSubmitted(true);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleResetDemo = () => {
    setFormData({...INITIAL_FORM_STATE});
    setStep(1);
    setStepErrors([]);
    setSubmitted(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const showSafeSleepReminder =
    (formData.sleepPosition && formData.sleepPosition !== 'Barriga para cima') ||
    (formData.sleepSurface && formData.sleepSurface !== 'Colchão firme e plano') ||
    (formData.cribObjects && formData.cribObjects !== 'Nenhum — espaço totalmente livre');

  const showClinicalReminder = formData.respiratoryOrClinicalSigns === 'sim';

  const progressPercent = (step / 4) * 100;

  if (submitted) {
    return (
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B8CCE1]/35 text-[#355779]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1
              className="font-display mt-5 text-2xl font-semibold text-[#355779] sm:text-3xl"
              style={{textWrap: 'balance'}}
            >
              Obrigada por compartilhar um pouco da rotina do(a) {formData.babyName}.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#355779]/90">
              Cada detalhe informado pelos responsáveis ajuda a construir um olhar cuidadoso,
              individualizado e respeitoso sobre o descanso do seu bebê. Agradecemos pela confiança
              em dar esse primeiro passo com a Meu Bebê Dorme.
            </p>

            {/* Clear Demo Mode Confirmation Banner */}
            <div className="mt-6 rounded-2xl border border-[#F2E9DD] bg-[#E8E3EF]/40 p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#355779]" aria-hidden="true" />
                <div className="space-y-1.5 text-sm leading-relaxed text-[#355779]">
                  <p className="font-semibold">Modo demonstrativo de privacidade ativo</p>
                  <p className="text-[#355779]/90">
                    Como este site ainda não está conectado a um servidor protegido com controle de
                    acesso, nenhuma resposta informada foi enviada pela internet nem armazenada no
                    navegador. Os dados permanecem apenas nesta tela temporária até você sair ou
                    limpar o formulário.
                  </p>
                </div>
              </div>
            </div>

            {/* Brief overview without exposing sensitive health details needlessly */}
            <div className="mt-6 rounded-2xl border border-[#F2E9DD] bg-[#F2E9DD]/45 p-5">
              <h2 className="font-display text-base font-semibold text-[#355779]">
                Resumo desta simulação de preenchimento
              </h2>
              <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[#355779]/75">Responsáveis</dt>
                  <dd className="font-medium text-[#355779]">{formData.caregiverNames}</dd>
                </div>
                <div>
                  <dt className="text-[#355779]/75">Bebê</dt>
                  <dd className="font-medium text-[#355779]">{formData.babyName}</dd>
                </div>
                <div>
                  <dt className="text-[#355779]/75">Formato de interesse</dt>
                  <dd className="font-medium text-[#355779]">{formData.preferredPlan}</dd>
                </div>
                <div>
                  <dt className="text-[#355779]/75">Contato por WhatsApp</dt>
                  <dd className="font-medium text-[#355779]">
                    {formData.whatsappAuthorized ? 'Autorizado pelos responsáveis' : 'Não solicitado'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() =>
                  onOpenWhatsApp(
                    `Olá! Preenchi a etapa inicial do formulário da Meu Bebê Dorme para o(a) ${formData.babyName} (${formData.preferredPlan}) e gostaria de conversar sobre os próximos passos.`
                  )
                }
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#355779] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Conversar pelo WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-5 py-2.5 text-sm font-semibold text-[#355779] transition-colors hover:bg-[#F2E9DD]/60"
              >
                Voltar para o início
              </button>

              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[#355779]/85 transition-colors hover:bg-[#F2E9DD]/60 hover:text-[#355779]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Limpar dados da tela</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 px-4 py-2 text-sm font-semibold text-[#355779] shadow-xs transition-colors hover:border-[#B8CCE1] hover:bg-[#FFFDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar para a página inicial</span>
        </button>

        {/* Page Header */}
        <div className="mt-5 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-8">
          <p className="text-sm font-medium text-[#355779]/80">
            Levantamento inicial educativo
          </p>
          <h1
            className="font-display mt-2 text-3xl font-semibold tracking-normal text-[#355779] sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Conhecendo o soninho do seu bebê
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#355779]/90">
            Responda com calma às perguntas abaixo para que possamos compreender os hábitos de
            descanso, o ambiente e as prioridades da sua família.
          </p>
        </div>

        {/* Educational + Demo Mode Transparency Banner */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-5 text-sm text-[#355779] shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#355779]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Caráter educativo:</strong> este formulário é um
              levantamento educativo da rotina, não um instrumento de diagnóstico médico.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-5 text-sm text-[#355779] shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#355779]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Versão demonstrativa:</strong> sem armazenamento
              local no navegador e sem envio automático até a integração de servidor seguro.
            </p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-6 rounded-2xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-5 shadow-[0_8px_24px_rgba(53,87,121,0.07)] backdrop-blur-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-semibold text-[#355779] tabular-nums">
              Etapa {step} de 4 — {STEP_META[step - 1].title}
            </span>
            <span className="text-[#355779]/80 tabular-nums">{progressPercent}%</span>
          </div>
          <div
            className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F2E9DD]"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={4}
          >
            <div
              className="h-full rounded-full bg-[#355779] transition-all duration-300"
              style={{width: `${progressPercent}%`}}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {STEP_META.map((item) => {
              const isCurrent = item.number === step;
              const isPast = item.number < step;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => {
                    if (item.number < step) {
                      setStepErrors([]);
                      setStep(item.number);
                    }
                  }}
                  disabled={item.number > step}
                  className={`rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                    isCurrent
                      ? 'bg-[#355779] font-semibold text-[#FFFDF8]'
                      : isPast
                        ? 'bg-[#B8CCE1]/35 font-medium text-[#355779] hover:bg-[#B8CCE1]/50'
                        : 'bg-[#F2E9DD]/55 text-[#355779]/70'
                  }`}
                >
                  <span className="block tabular-nums">Etapa {item.number}</span>
                  <span className="mt-0.5 block truncate">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Validation Errors Alert */}
        {stepErrors.length > 0 && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-amber-700/25 bg-[#FFFDF8] p-4 text-sm text-[#355779] shadow-[0_8px_24px_rgba(53,87,121,0.08)]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#355779]" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Confira alguns campos antes de avançar para a próxima etapa:
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4">
                  {stepErrors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 rounded-3xl border-[1.5px] border-[#F2E9DD] bg-[#FFFDF8]/95 p-6 shadow-[0_10px_28px_rgba(53,87,121,0.08)] backdrop-blur-xs sm:p-8"
        >
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-[#F2E9DD] pb-4">
                <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                  Etapa 1 – Dados básicos e saúde
                </h2>
                <p className="mt-1 text-sm text-[#355779]/85">
                  Informações iniciais sobre o bebê, os cuidadores e o acompanhamento pediátrico.
                </p>
              </div>

              <div>
                <label
                  htmlFor="preferredPlan"
                  className="block text-sm font-medium text-[#355779]"
                >
                  Modalidade de interesse (opcional)
                </label>
                <select
                  id="preferredPlan"
                  value={formData.preferredPlan}
                  onChange={(e) => updateField('preferredPlan', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                >
                  <option value="A decidir na conversa individual">
                    Ainda vou decidir na conversa individual
                  </option>
                  <option value="Acompanhamento de 15 dias">Acompanhamento de 15 dias</option>
                  <option value="Acompanhamento de 21 dias">Acompanhamento de 21 dias</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="caregiverNames"
                  className="block text-sm font-medium text-[#355779]"
                >
                  1. Nome completo dos pais ou cuidadores *
                </label>
                <input
                  id="caregiverNames"
                  type="text"
                  value={formData.caregiverNames}
                  onChange={(e) => updateField('caregiverNames', e.target.value)}
                  placeholder="Ex.: Mariana Souza e Rafael Souza"
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="babyName" className="block text-sm font-medium text-[#355779]">
                    2. Nome do bebê *
                  </label>
                  <input
                    id="babyName"
                    type="text"
                    value={formData.babyName}
                    onChange={(e) => updateField('babyName', e.target.value)}
                    placeholder="Ex.: Helena"
                    className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="birthDate" className="block text-sm font-medium text-[#355779]">
                    3. Data de nascimento *
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => updateField('birthDate', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                  />
                </div>
              </div>

              {/* 4. Prematuro */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  4. Nasceu prematuro? Se sim, com quantas semanas? *
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {[
                    {value: 'nao', label: 'Não (a termo)'},
                    {value: 'sim', label: 'Sim, nasceu prematuro'},
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
                        formData.premature === option.value
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="premature"
                        value={option.value}
                        checked={formData.premature === option.value}
                        onChange={() => updateField('premature', option.value as 'nao' | 'sim')}
                        className="accent-[#355779]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
                {formData.premature === 'sim' && (
                  <div className="mt-3 max-w-xs">
                    <label
                      htmlFor="prematureWeeks"
                      className="block text-xs font-medium text-[#355779]"
                    >
                      Com quantas semanas de gestação? *
                    </label>
                    <input
                      id="prematureWeeks"
                      type="text"
                      value={formData.prematureWeeks}
                      onChange={(e) => updateField('prematureWeeks', e.target.value)}
                      placeholder="Ex.: 34 semanas"
                      className="mt-1 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* 5. Condição de saúde */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  5. Possui alguma condição de saúde diagnosticada ou em investigação? *
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {[
                    {value: 'nao', label: 'Não'},
                    {value: 'sim', label: 'Sim'},
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
                        formData.healthCondition === option.value
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="healthCondition"
                        value={option.value}
                        checked={formData.healthCondition === option.value}
                        onChange={() =>
                          updateField('healthCondition', option.value as 'nao' | 'sim')
                        }
                        className="accent-[#355779]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
                {formData.healthCondition === 'sim' && (
                  <textarea
                    rows={2}
                    value={formData.healthConditionDetails}
                    onChange={(e) => updateField('healthConditionDetails', e.target.value)}
                    placeholder="Se desejar, conte brevemente qual condição (ex.: refluxo, APLV, acompanhamento específico)."
                    className="mt-3 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                  />
                )}
              </div>

              {/* 6. Medicamentos ou vitaminas */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  6. Utiliza medicamentos ou vitaminas? *
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {[
                    {value: 'nao', label: 'Não'},
                    {value: 'sim', label: 'Sim'},
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
                        formData.medications === option.value
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="medications"
                        value={option.value}
                        checked={formData.medications === option.value}
                        onChange={() => updateField('medications', option.value as 'nao' | 'sim')}
                        className="accent-[#355779]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
                {formData.medications === 'sim' && (
                  <input
                    type="text"
                    value={formData.medicationsDetails}
                    onChange={(e) => updateField('medicationsDetails', e.target.value)}
                    placeholder="Quais medicamentos ou vitaminas estão em uso?"
                    className="mt-3 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                  />
                )}
              </div>

              {/* 7. Avaliação pediátrica recente */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  7. O pediatra avaliou o crescimento e o ganho de peso recentemente? *
                </p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {[
                    'Sim, tudo adequado',
                    'Em acompanhamento de perto',
                    'Ainda não passou por consulta recente',
                  ].map((option) => (
                    <label
                      key={option}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                        formData.pediatricGrowthCheck === option
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pediatricGrowthCheck"
                        value={option}
                        checked={formData.pediatricGrowthCheck === option}
                        onChange={() => updateField('pediatricGrowthCheck', option)}
                        className="accent-[#355779]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-[#F2E9DD] pb-4">
                <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                  Etapa 2 – Alimentação e rotina diurna
                </h2>
                <p className="mt-1 text-sm text-[#355779]/85">
                  Como transcorre o dia do bebê, suas sonecas, alimentação e rede de cuidados.
                </p>
              </div>

              {/* 8. Alimentação */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  8. Como é a alimentação atual? *
                </p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {FEEDING_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                        formData.feedingType === option
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="feedingType"
                        value={option}
                        checked={formData.feedingType === option}
                        onChange={() => updateField('feedingType', option)}
                        className="accent-[#355779]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 9. Horário de acordar */}
              <div>
                <label
                  htmlFor="morningWakeTime"
                  className="block text-sm font-medium text-[#355779]"
                >
                  9. Qual horário costuma acordar pela manhã? *
                </label>
                <input
                  id="morningWakeTime"
                  type="text"
                  value={formData.morningWakeTime}
                  onChange={(e) => updateField('morningWakeTime', e.target.value)}
                  placeholder="Ex.: Entre 6h30 e 7h15"
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 10. Quantidade e duração das sonecas */}
              <div>
                <label
                  htmlFor="daytimeNapsCountDuration"
                  className="block text-sm font-medium text-[#355779]"
                >
                  10. Quantas sonecas realiza por dia e quanto tempo duram? *
                </label>
                <textarea
                  id="daytimeNapsCountDuration"
                  rows={2}
                  value={formData.daytimeNapsCountDuration}
                  onChange={(e) => updateField('daytimeNapsCountDuration', e.target.value)}
                  placeholder="Ex.: Faz cerca de 3 sonecas; duas costumam durar 30 a 40 minutos e uma à tarde chega a 1 hora."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 11. Como e onde dorme durante o dia */}
              <div>
                <label
                  htmlFor="daytimeSleepHowWhere"
                  className="block text-sm font-medium text-[#355779]"
                >
                  11. Como e onde dorme durante o dia? *
                </label>
                <textarea
                  id="daytimeSleepHowWhere"
                  rows={2}
                  value={formData.daytimeSleepHowWhere}
                  onChange={(e) => updateField('daytimeSleepHowWhere', e.target.value)}
                  placeholder="Ex.: Adormece no colo ou mamando e depois tentamos transferir para o berço."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 12. Quem cuida durante o dia */}
              <div>
                <label
                  htmlFor="daytimeCaregiver"
                  className="block text-sm font-medium text-[#355779]"
                >
                  12. Quem cuida do bebê durante o dia? *
                </label>
                <input
                  id="daytimeCaregiver"
                  type="text"
                  value={formData.daytimeCaregiver}
                  onChange={(e) => updateField('daytimeCaregiver', e.target.value)}
                  placeholder="Ex.: Mãe e avó materna / Creche no período da tarde"
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-[#F2E9DD] pb-4">
                <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                  Etapa 3 – Sono noturno e ambiente
                </h2>
                <p className="mt-1 text-sm text-[#355779]/85">
                  Detalhes sobre o quarto, o ritual noturno, os despertares e a segurança do espaço
                  de sono.
                </p>
              </div>

              {/* 13. Onde dorme */}
              <div>
                <p className="text-sm font-medium text-[#355779]">13. Onde o bebê dorme? *</p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {SLEEP_PLACE_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                        formData.nightSleepPlace === option
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="nightSleepPlace"
                        value={option}
                        checked={formData.nightSleepPlace === option}
                        onChange={() => updateField('nightSleepPlace', option)}
                        className="accent-[#355779]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                {formData.nightSleepPlace === 'Outro' && (
                  <input
                    type="text"
                    value={formData.nightSleepPlaceOther}
                    onChange={(e) => updateField('nightSleepPlaceOther', e.target.value)}
                    placeholder="Conte onde o bebê dorme à noite"
                    className="mt-3 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                  />
                )}
              </div>

              {/* 14. Ambiente do quarto */}
              <div>
                <label
                  htmlFor="roomEnvironment"
                  className="block text-sm font-medium text-[#355779]"
                >
                  14. Como é o ambiente do quarto? *
                </label>
                <textarea
                  id="roomEnvironment"
                  rows={2}
                  value={formData.roomEnvironment}
                  onChange={(e) => updateField('roomEnvironment', e.target.value)}
                  placeholder="Conte sobre iluminação (escuro total, abajur), temperatura, ventilação e ruídos."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 15. Ritual antes de dormir */}
              <div>
                <label
                  htmlFor="bedtimeRitual"
                  className="block text-sm font-medium text-[#355779]"
                >
                  15. Existe algum ritual antes de dormir? *
                </label>
                <textarea
                  id="bedtimeRitual"
                  rows={2}
                  value={formData.bedtimeRitual}
                  onChange={(e) => updateField('bedtimeRitual', e.target.value)}
                  placeholder="Ex.: Banho morno, massagem, troca para pijama, luz baixa e canção de ninar."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* 16. Horário que costuma adormecer */}
                <div>
                  <label htmlFor="bedtimeHour" className="block text-sm font-medium text-[#355779]">
                    16. Qual horário costuma adormecer? *
                  </label>
                  <input
                    id="bedtimeHour"
                    type="text"
                    value={formData.bedtimeHour}
                    onChange={(e) => updateField('bedtimeHour', e.target.value)}
                    placeholder="Ex.: Por volta das 20h30"
                    className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                  />
                </div>

                {/* 18. Despertares */}
                <div>
                  <label
                    htmlFor="nightWakingsCount"
                    className="block text-sm font-medium text-[#355779]"
                  >
                    18. Quantas vezes costuma acordar durante a madrugada? *
                  </label>
                  <input
                    id="nightWakingsCount"
                    type="text"
                    value={formData.nightWakingsCount}
                    onChange={(e) => updateField('nightWakingsCount', e.target.value)}
                    placeholder="Ex.: 3 a 4 vezes por noite"
                    className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                  />
                </div>
              </div>

              {/* 17. O que precisa para adormecer */}
              <div>
                <label
                  htmlFor="sleepAssociations"
                  className="block text-sm font-medium text-[#355779]"
                >
                  17. O que precisa para conseguir adormecer? *
                </label>
                <textarea
                  id="sleepAssociations"
                  rows={2}
                  value={formData.sleepAssociations}
                  onChange={(e) => updateField('sleepAssociations', e.target.value)}
                  placeholder="Ex.: Colo em movimento, peito/mamadeira, chupeta, carinho nas costas no berço."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* Perguntas adicionais de Segurança do Sono e Sinais Pediátricos */}
              <div className="rounded-2xl border border-[#F2E9DD] bg-[#F2E9DD]/45 p-5 space-y-5">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#355779]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#355779]">
                      Segurança do ambiente e observação de sinais importantes
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#355779]/85">
                      Essas perguntas nos ajudam a orientar cuidados preventivos de sono seguro e
                      identificar pontos que merecem conversa com o pediatra.
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sleepPosition"
                    className="block text-sm font-medium text-[#355779]"
                  >
                    Em qual posição o bebê é colocado para dormir? *
                  </label>
                  <select
                    id="sleepPosition"
                    value={formData.sleepPosition}
                    onChange={(e) => updateField('sleepPosition', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="Barriga para cima">Barriga para cima (decúbito dorsal)</option>
                    <option value="De lado">De lado</option>
                    <option value="De bruços">De bruços</option>
                    <option value="Varia ao longo da noite">
                      Colocado de barriga para cima, mas já rola sozinho
                    </option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sleepSurface"
                      className="block text-sm font-medium text-[#355779]"
                    >
                      Como é a superfície onde dorme? *
                    </label>
                    <select
                      id="sleepSurface"
                      value={formData.sleepSurface}
                      onChange={(e) => updateField('sleepSurface', e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                    >
                      <option value="">Selecione...</option>
                      <option value="Colchão firme e plano">
                        Colchão firme e plano com lençol ajustado
                      </option>
                      <option value="Superfície macia">
                        Superfície macia (cama de adulto, sofá, almofadão)
                      </option>
                      <option value="Carrinho ou bebê conforto">
                        Carrinho, rede ou bebê conforto com frequência
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cribObjects"
                      className="block text-sm font-medium text-[#355779]"
                    >
                      Há objetos no espaço de sono? *
                    </label>
                    <select
                      id="cribObjects"
                      value={formData.cribObjects}
                      onChange={(e) => updateField('cribObjects', e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                    >
                      <option value="">Selecione...</option>
                      <option value="Nenhum — espaço totalmente livre">
                        Nenhum — espaço totalmente livre
                      </option>
                      <option value="Travesseiro ou protetor de berço">
                        Travesseiro, almofada ou protetor de berço
                      </option>
                      <option value="Mantas soltas ou pelúcias">
                        Mantas soltas, cobertores ou pelúcias
                      </option>
                    </select>
                  </div>
                </div>

                {showSafeSleepReminder && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#355779]/20 bg-[#FFFDF8] p-3.5 text-xs leading-relaxed text-[#355779]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#355779]" aria-hidden="true" />
                    <p>
                      <strong className="font-semibold">Lembrete educativo de sono seguro:</strong>{' '}
                      órgãos pediátricos como a SBP recomendam colocar bebês menores de 1 ano de
                      barriga para cima, em colchão firme e plano, sem travesseiros, protetores de
                      berço, mantas soltas ou bichinhos dentro do espaço de sono. Abordaremos essas
                      adaptações com carinho na conversa inicial.
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-[#355779]">
                    O bebê apresenta roncos frequentes, pausas respiratórias, respiração com
                    esforço, sudorese intensa ao dormir ou outros sinais que mereçam avaliação
                    pediátrica? *
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {[
                      {value: 'nao', label: 'Não observamos esses sinais'},
                      {value: 'sim', label: 'Sim, já observamos algum sinal'},
                    ].map((option) => (
                      <label
                        key={option.value}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
                          formData.respiratoryOrClinicalSigns === option.value
                            ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                            : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="respiratoryOrClinicalSigns"
                          value={option.value}
                          checked={formData.respiratoryOrClinicalSigns === option.value}
                          onChange={() =>
                            updateField(
                              'respiratoryOrClinicalSigns',
                              option.value as 'nao' | 'sim'
                            )
                          }
                          className="accent-[#355779]"
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {showClinicalReminder && (
                    <div className="mt-3 space-y-2.5">
                      <textarea
                        rows={2}
                        value={formData.respiratorySignsDetails}
                        onChange={(e) => updateField('respiratorySignsDetails', e.target.value)}
                        placeholder="Descreva brevemente o que tem observado."
                        className="w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                      />
                      <div className="flex items-start gap-2.5 rounded-xl border border-amber-700/20 bg-[#F7D889]/30 p-3.5 text-xs leading-relaxed text-[#355779]">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#355779]"
                          aria-hidden="true"
                        />
                        <p>
                          Sinais respiratórios durante o sono ou desconfortos persistentes devem ser
                          avaliados diretamente pelo pediatra antes ou paralelamente a qualquer
                          reorganização de rotina.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="border-b border-[#F2E9DD] pb-4">
                <h2 className="font-display text-xl font-semibold text-[#355779] sm:text-2xl">
                  Etapa 4 – Expectativas da família
                </h2>
                <p className="mt-1 text-sm text-[#355779]/85">
                  Queremos ouvir o que faz sentido para vocês e respeitar os limites da família.
                </p>
              </div>

              {/* 19. Nível de cansaço */}
              <div>
                <p className="text-sm font-medium text-[#355779]">
                  19. Como está o nível de cansaço da família? *
                </p>
                <div className="mt-2 space-y-2">
                  {FATIGUE_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                        formData.fatigueLevel === option
                          ? 'border-[#355779] bg-[#B8CCE1]/30 font-semibold text-[#355779]'
                          : 'border-[#F2E9DD] bg-[#FFFDF8] text-[#355779] hover:border-[#B8CCE1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="fatigueLevel"
                        value={option}
                        checked={formData.fatigueLevel === option}
                        onChange={() => updateField('fatigueLevel', option)}
                        className="accent-[#355779]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 20. Principal objetivo */}
              <div>
                <label htmlFor="mainGoal" className="block text-sm font-medium text-[#355779]">
                  20. Qual é o principal objetivo dos responsáveis? *
                </label>
                <textarea
                  id="mainGoal"
                  rows={2}
                  value={formData.mainGoal}
                  onChange={(e) => updateField('mainGoal', e.target.value)}
                  placeholder="Ex.: Ter horários mais previsíveis de sonecas e mais calma na hora de dormir à noite."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 21. O que não gostariam de fazer */}
              <div>
                <label htmlFor="boundaries" className="block text-sm font-medium text-[#355779]">
                  21. O que não gostariam de fazer durante o processo? *
                </label>
                <textarea
                  id="boundaries"
                  rows={2}
                  value={formData.boundaries}
                  onChange={(e) => updateField('boundaries', e.target.value)}
                  placeholder="Ex.: Não queremos deixar o bebê chorando sozinho nem interromper as mamadas noturnas."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* 22. Informação adicional */}
              <div>
                <label
                  htmlFor="additionalNotes"
                  className="block text-sm font-medium text-[#355779]"
                >
                  22. Existe alguma informação adicional importante?
                </label>
                <textarea
                  id="additionalNotes"
                  rows={3}
                  value={formData.additionalNotes}
                  onChange={(e) => updateField('additionalNotes', e.target.value)}
                  placeholder="Retorno ao trabalho, viagem próxima, irmãos mais velhos ou qualquer contexto relevante."
                  className="mt-1.5 w-full rounded-xl border border-[#355779]/20 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#355779] placeholder:text-[#355779]/45 focus:border-[#355779] focus:outline-none"
                />
              </div>

              {/* Autorização de WhatsApp */}
              <div className="rounded-2xl border border-[#F2E9DD] bg-[#F2E9DD]/45 p-5 space-y-3">
                <label className="flex cursor-pointer items-start gap-3 text-sm text-[#355779]">
                  <input
                    type="checkbox"
                    checked={formData.whatsappAuthorized}
                    onChange={(e) => updateField('whatsappAuthorized', e.target.checked)}
                    className="mt-1 h-4 w-4 rounded accent-[#355779]"
                  />
                  <span>
                    <strong className="font-semibold">Autorização de contato pelo WhatsApp:</strong>{' '}
                    autorizo que a equipe da Meu Bebê Dorme entre em contato pelo WhatsApp para
                    agendamento da conversa inicial e orientações sobre a consultoria.
                  </span>
                </label>

                {formData.whatsappAuthorized && (
                  <div className="pl-7">
                    <label
                      htmlFor="whatsappContact"
                      className="block text-xs font-medium text-[#355779]"
                    >
                      Número de WhatsApp com DDD *
                    </label>
                    <input
                      id="whatsappContact"
                      type="tel"
                      value={formData.whatsappContact}
                      onChange={(e) => updateField('whatsappContact', e.target.value)}
                      placeholder="(00) 00000-0000"
                      className="mt-1 max-w-xs rounded-xl border border-[#B8CCE1] bg-[#FFFDF8] px-3.5 py-2 text-sm text-[#355779] focus:border-[#355779] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Aviso de privacidade e consentimento específico (LGPD dados da criança e saúde) */}
              <div className="rounded-2xl border border-[#F2E9DD] bg-[#E8E3EF]/40 p-5 space-y-3">
                <p className="text-xs leading-relaxed text-[#355779]">
                  <strong className="font-semibold">
                    Privacidade e proteção de dados da criança (LGPD):
                  </strong>{' '}
                  as informações preenchidas neste levantamento incluem dados sobre a rotina e
                  condições de saúde do bebê, tratados exclusivamente para fins de orientação
                  educativa familiar dentro da consultoria, em conformidade com a Lei Geral de
                  Proteção de Dados (art. 14 da LGPD). Nesta versão demonstrativa, nenhuma resposta
                  é gravada no navegador ou transmitida a servidores externos.
                </p>

                <label className="flex cursor-pointer items-start gap-3 text-sm text-[#355779]">
                  <input
                    type="checkbox"
                    checked={formData.privacyConsent}
                    onChange={(e) => updateField('privacyConsent', e.target.checked)}
                    className="mt-1 h-4 w-4 rounded accent-[#355779]"
                  />
                  <span>
                    Declaro ser responsável legal pela criança e dou meu consentimento específico e
                    em destaque para o tratamento educativo das informações informadas, ciente de
                    que este formulário não constitui diagnóstico médico.{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold underline decoration-[#355779]/50 underline-offset-2 hover:text-[#355779]"
                    >
                      Ler Política de Privacidade
                    </button>
                    . *
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#355779]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevious}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#355779]/25 bg-[#FFFDF8] px-5 py-2.5 text-sm font-semibold text-[#355779] transition-colors hover:bg-[#F2E9DD]/60"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Etapa anterior</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#355779] px-6 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
              >
                <span>Continuar para etapa {step + 1}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#355779] px-6 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
              >
                <span>Finalizar visualização demonstrativa</span>
                <CheckCircle2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
