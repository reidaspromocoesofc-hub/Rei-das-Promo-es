import { useState } from 'react';
import type { PlateVariant, ReviewItem } from '../data/reviews';

interface EditorialPlateProps {
  review: ReviewItem;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

function PlateIllustration({ variant }: { variant: PlateVariant }) {
  const stroke = 'currentColor';
  switch (variant) {
    case 'streaming-stick':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="28" y="42" width="96" height="36" rx="8" stroke={stroke} strokeWidth="1.5" />
          <rect x="124" y="51" width="24" height="18" rx="2" stroke={stroke} strokeWidth="1.5" />
          <line x1="130" y1="56" x2="142" y2="56" stroke={stroke} strokeWidth="1.5" />
          <line x1="130" y1="64" x2="142" y2="64" stroke={stroke} strokeWidth="1.5" />
          <circle cx="52" cy="60" r="5" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="68" y1="60" x2="108" y2="60" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 4" />
        </svg>
      );
    case 'console-handheld':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="44" y="28" width="92" height="58" rx="6" stroke={stroke} strokeWidth="1.5" />
          <path d="M44 38H26C20 38 16 44 16 52V78C16 86 22 92 28 92C33 92 38 86 44 76" stroke={stroke} strokeWidth="1.5" />
          <path d="M136 38H154C160 38 164 44 164 52V78C164 86 158 92 152 92C147 92 142 86 136 76" stroke={stroke} strokeWidth="1.5" />
          <circle cx="30" cy="56" r="4" stroke="#C43E1A" strokeWidth="1.5" />
          <circle cx="150" cy="56" r="4" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="64" y1="57" x2="116" y2="57" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.45" />
        </svg>
      );
    case 'switch-joy':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="24" y="28" width="24" height="64" rx="12" stroke={stroke} strokeWidth="1.5" />
          <rect x="132" y="28" width="24" height="64" rx="12" stroke="#C43E1A" strokeWidth="1.5" />
          <rect x="52" y="28" width="76" height="64" rx="4" stroke={stroke} strokeWidth="1.5" />
          <circle cx="36" cy="48" r="4" stroke={stroke} strokeWidth="1.5" />
          <circle cx="144" cy="70" r="4" stroke="#C43E1A" strokeWidth="1.5" />
          <rect x="62" y="38" width="56" height="44" rx="2" stroke={stroke} strokeWidth="1" strokeOpacity="0.4" />
        </svg>
      );
    case 'laptop-tuf':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="36" y="24" width="108" height="64" rx="4" stroke={stroke} strokeWidth="1.5" />
          <rect x="44" y="32" width="92" height="48" rx="1.5" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
          <path d="M22 92H158L148 98H32L22 92Z" stroke={stroke} strokeWidth="1.5" />
          <line x1="78" y1="88" x2="102" y2="88" stroke="#C43E1A" strokeWidth="2" />
        </svg>
      );
    case 'washer-dryer':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="52" y="16" width="76" height="88" rx="4" stroke={stroke} strokeWidth="1.5" />
          <line x1="52" y1="34" x2="128" y2="34" stroke={stroke} strokeWidth="1.5" />
          <circle cx="90" cy="68" r="22" stroke={stroke} strokeWidth="1.5" />
          <circle cx="90" cy="68" r="14" stroke="#C43E1A" strokeWidth="1.25" strokeDasharray="4 4" />
          <circle cx="114" cy="25" r="2.5" stroke={stroke} strokeWidth="1.5" />
          <line x1="62" y1="25" x2="80" y2="25" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'blender':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <path d="M68 24H112L104 74H76L68 24Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M110 34H122C126 34 128 38 127 44L124 62C123 66 119 68 114 68H105" stroke={stroke} strokeWidth="1.5" />
          <rect x="70" y="74" width="40" height="28" rx="4" stroke={stroke} strokeWidth="1.5" />
          <circle cx="90" cy="88" r="5" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="64" y1="24" x2="116" y2="24" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'toothbrush':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <line x1="48" y1="98" x2="122" y2="24" stroke={stroke} strokeWidth="2" />
          <circle cx="128" cy="18" r="7" stroke="#C43E1A" strokeWidth="1.5" />
          <circle cx="90" cy="56" r="4" stroke={stroke} strokeWidth="1.5" />
          <line x1="36" y1="100" x2="144" y2="100" stroke={stroke} strokeWidth="1" strokeOpacity="0.35" />
        </svg>
      );
    case 'airfryer':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="54" y="18" width="72" height="84" rx="12" stroke={stroke} strokeWidth="1.5" />
          <line x1="54" y1="48" x2="126" y2="48" stroke={stroke} strokeWidth="1.5" />
          <rect x="72" y="28" width="36" height="10" rx="2" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="76" y1="62" x2="104" y2="62" stroke={stroke} strokeWidth="2" />
          <rect x="68" y="72" width="44" height="20" rx="3" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
        </svg>
      );
    case 'stove':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="46" y="24" width="88" height="78" rx="3" stroke={stroke} strokeWidth="1.5" />
          <line x1="46" y1="42" x2="134" y2="42" stroke={stroke} strokeWidth="1.5" />
          <circle cx="64" cy="33" r="3" stroke="#C43E1A" strokeWidth="1.5" />
          <circle cx="80" cy="33" r="3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="100" cy="33" r="3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="116" cy="33" r="3" stroke={stroke} strokeWidth="1.5" />
          <rect x="58" y="54" width="64" height="36" rx="2" stroke={stroke} strokeWidth="1.25" />
          <line x1="66" y1="50" x2="114" y2="50" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'ac-portable':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="60" y="18" width="60" height="82" rx="6" stroke={stroke} strokeWidth="1.5" />
          <line x1="72" y1="30" x2="108" y2="30" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="72" y1="38" x2="108" y2="38" stroke={stroke} strokeWidth="1.25" />
          <rect x="74" y="54" width="32" height="30" rx="2" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="72" cy="104" r="3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="108" cy="104" r="3" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'razor':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="64" y="24" width="52" height="18" rx="4" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="72" y1="30" x2="108" y2="30" stroke={stroke} strokeWidth="1" />
          <line x1="72" y1="36" x2="108" y2="36" stroke={stroke} strokeWidth="1" />
          <rect x="85" y="42" width="10" height="58" rx="5" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="66" y="16" width="48" height="88" rx="8" stroke={stroke} strokeWidth="1.5" />
          <circle cx="80" cy="34" r="5" stroke="#C43E1A" strokeWidth="1.5" />
          <circle cx="80" cy="48" r="5" stroke={stroke} strokeWidth="1.5" />
          <line x1="82" y1="94" x2="98" y2="94" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.5" />
        </svg>
      );
    case 'intercom':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <rect x="44" y="40" width="92" height="40" rx="16" stroke={stroke} strokeWidth="1.5" />
          <circle cx="72" cy="60" r="10" stroke="#C43E1A" strokeWidth="1.5" />
          <line x1="94" y1="54" x2="120" y2="54" stroke={stroke} strokeWidth="1.5" />
          <line x1="94" y1="66" x2="114" y2="66" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'baby-huggies':
    case 'baby-monica':
      return (
        <svg viewBox="0 0 180 120" fill="none" className="w-36 h-24 text-[#181715]" aria-hidden="true">
          <path
            d="M52 28H128V62C128 82 114 96 90 96C66 96 52 82 52 62V28Z"
            stroke={variant === 'baby-huggies' ? '#C43E1A' : stroke}
            strokeWidth="1.5"
          />
          <line x1="52" y1="42" x2="128" y2="42" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.45" />
          <path d="M52 56C66 58 76 72 78 93" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.5" />
          <path d="M128 56C114 58 104 72 102 93" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.5" />
          <circle cx="90" cy="64" r="5" stroke="#C43E1A" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function EditorialPlate({
  review,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialPlateProps) {
  const [imageError, setImageError] = useState(false);

  if (review.image && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE9E2] ${aspectClass} ${className}`}>
        <img
          src={review.image}
          alt={review.imageAlt ?? review.title}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F2F0EB] border border-[#E4E0D8] ${aspectClass} ${className}`}
    >
      <div className="flex h-full w-full flex-col justify-between p-6">
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#706B63]">
          <span>№ {review.indexLabel}</span>
          <span>{review.category}</span>
        </div>

        <div className="flex flex-1 items-center justify-center py-2 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
          <PlateIllustration variant={review.plateVariant ?? 'streaming-stick'} />
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-[#DFDBD2] pt-3">
          <span className="font-serif text-base font-medium leading-snug text-[#181715] truncate">
            {review.shortTitle}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-[#706B63] whitespace-nowrap shrink-0">
            {review.plateSubtitle ?? review.storeName}
          </span>
        </div>
      </div>
    </div>
  );
}
