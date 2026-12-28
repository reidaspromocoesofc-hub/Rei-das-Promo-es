import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

interface CommunityModalProps {
  open: boolean;
  onClose: () => void;
}

export function CommunityModal({ open, onClose }: CommunityModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const channels = [
    SITE_CONFIG.channels.whatsapp,
    SITE_CONFIG.channels.telegram,
    SITE_CONFIG.channels.instagram,
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-md border border-[#E4E0D8] bg-[#FAF9F6] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
          <div>
            <p className="text-xs font-medium text-[#C43E1A]">Canais oficiais</p>
            <h2
              id="community-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#181715]"
            >
              Comunidade de Ofertas
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fechar janela"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#57534C] hover:bg-[#ECE9E2] hover:text-[#181715] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#57534C]">
          Escolha onde prefere acompanhar os achadinhos e quedas de preço do {SITE_CONFIG.name}.
        </p>

        <div className="mt-5 space-y-2.5">
          {channels.map((channel) => (
            <a
              key={channel.shortLabel}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-between rounded-md border border-[#D8D3C9] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#181715] transition-colors hover:border-[#C43E1A] hover:text-[#C43E1A]"
            >
              <span>{channel.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
