import {useEffect} from 'react';
import {X} from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({open, onClose}: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#233C56]/45 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#355779]/15 bg-[#FFFDF8] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#355779]/10 pb-4">
          <h2
            id="privacy-modal-title"
            className="font-display text-2xl font-semibold text-[#233C56]"
          >
            Política de Privacidade e Proteção de Dados
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#355779]/15 text-[#355779] hover:bg-[#F2E9DD]/60"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#355779]/95">
          <p>
            A <strong className="font-semibold text-[#233C56]">Meu Bebê Dorme – Consultoria do Sono Infantil</strong>{' '}
            valoriza a privacidade das famílias e trata a proteção das informações compartilhadas
            pelos responsáveis com rigor, transparência e respeito à Lei Geral de Proteção de
            Dados (Lei nº 13.709/2018 – LGPD).
          </p>

          <div>
            <h3 className="font-display text-base font-semibold text-[#233C56]">
              1. Finalidade exclusiva de orientação educativa
            </h3>
            <p className="mt-1">
              Os dados eventualmente informados sobre a rotina do bebê, hábitos alimentares,
              ambiente de sono e informações de saúde têm como única finalidade subsidiar a
              orientação educativa personalizada conduzida junto aos responsáveis legais. A
              consultoria não realiza diagnósticos, tratamentos ou prescrições médicas.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#233C56]">
              2. Dados de crianças e consentimento específico
            </h3>
            <p className="mt-1">
              Conforme o artigo 14 da LGPD, o tratamento de dados pessoais de crianças exige
              consentimento específico e em destaque fornecido por pelo menos um dos pais ou pelo
              responsável legal, no melhor interesse da criança.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#233C56]">
              3. Funcionamento atual do formulário demonstrativo
            </h3>
            <p className="mt-1">
              Enquanto não houver um servidor seguro dedicado com controle de acesso, autenticação e
              criptografia em trânsito e em repouso, o formulário "Conhecendo o soninho do seu bebê"
              opera em modo exclusivamente demonstrativo. Nenhuma resposta sensível é gravada no
              armazenamento local do navegador (como localStorage ou cookies) nem enviada a
              servidores externos.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#233C56]">
              4. Direitos dos responsáveis
            </h3>
            <p className="mt-1">
              Em futuras etapas com envio autenticado e armazenado, os responsáveis poderão a
              qualquer momento solicitar confirmação de tratamento, acesso, correção, eliminação dos
              dados e revogação do consentimento diretamente pelos canais oficiais da marca.
            </p>
          </div>
        </div>

        <div className="mt-7 border-t border-[#355779]/10 pt-5 text-right">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#355779] px-6 py-2.5 text-sm font-semibold text-[#FFFDF8] hover:bg-[#284461]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
