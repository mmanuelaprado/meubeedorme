import {MessageCircle} from 'lucide-react';

interface FloatingWhatsAppButtonProps {
  onClick: () => void;
}

export function FloatingWhatsAppButton({onClick}: FloatingWhatsAppButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Falar pelo WhatsApp com a Meu Bebê Dorme"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#FFFDF8]/40 bg-[#355779] px-4 text-sm font-semibold text-[#FFFDF8] shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#284461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355779] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-[#F7D889]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </button>
  );
}
