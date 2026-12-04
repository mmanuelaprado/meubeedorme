import {useEffect} from 'react';
import {ArrowRight, MessageCircle, X} from 'lucide-react';

interface WhatsAppDialogProps {
  open: boolean;
  onClose: () => void;
  onGoToForm: () => void;
}

export function WhatsAppDialog({open, onClose, onGoToForm}: WhatsAppDialogProps) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#233C56]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-[#355779]/15 bg-[#FFFDF8] p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B8CCE1]/40 text-[#355779]">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#355779]/15 text-[#355779] hover:bg-[#F2E9DD]/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="whatsapp-dialog-title"
          className="font-display mt-4 text-xl font-semibold text-[#233C56]"
        >
          Atendimento via WhatsApp
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-[#355779]/90">
          O número oficial de WhatsApp da Meu Bebê Dorme ainda não foi configurado neste projeto.
          Para ativá-lo, informe o número oficial no campo{' '}
          <code className="rounded bg-[#F2E9DD] px-1.5 py-0.5 text-xs text-[#233C56]">
            whatsappNumber
          </code>{' '}
          em <code className="rounded bg-[#F2E9DD] px-1.5 py-0.5 text-xs text-[#233C56]">src/config/siteConfig.ts</code>.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#355779]/90">
          Enquanto isso, você pode explorar o formulário inicial demonstrativo para conhecer as
          etapas de levantamento da rotina.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToForm();
            }}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#355779] px-4 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#284461]"
          >
            <span>Abrir formulário</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#355779]/20 px-4 py-2.5 text-sm font-semibold text-[#355779] hover:bg-[#F2E9DD]/60"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
