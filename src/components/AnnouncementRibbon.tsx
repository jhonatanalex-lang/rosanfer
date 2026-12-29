import React, { useMemo } from 'react';
import type { AnnouncementRibbonSpeed } from '../types';

interface AnnouncementRibbonProps {
  enabled?: boolean;
  text?: string;
  speed?: AnnouncementRibbonSpeed;
  /** Used inside Admin preview to render cleanly inside a card */
  isPreview?: boolean;
}

const SPEED_SECONDS_PER_100_CHARS: Record<AnnouncementRibbonSpeed, number> = {
  slow: 18,
  normal: 12.5,
  fast: 8.5,
};

export const AnnouncementRibbon: React.FC<AnnouncementRibbonProps> = ({
  enabled = true,
  text = '',
  speed = 'normal',
  isPreview = false,
}) => {
  const cleanedText = text.trim();

  const segments = useMemo(() => {
    if (!cleanedText) return [];
    const parts = cleanedText
      .split(/\s*[•|·]\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : [cleanedText];
  }, [cleanedText]);

  if (!enabled || segments.length === 0) {
    if (isPreview) {
      return (
        <div className="w-full py-2.5 px-4 bg-[#F7F1E8]/60 border border-dashed border-[#5C715E]/25 rounded-xl text-center text-xs text-[#5C715E]/80">
          {!enabled
            ? 'La cinta de anuncio está desactivada y no se mostrará en la portada.'
            : 'Escribe un mensaje arriba para previsualizar la cinta de portada.'}
        </div>
      );
    }
    return null;
  }

  // Repeat the segment sequence enough times inside each half so ultrawide monitors never see a gap
  const combinedLength = segments.reduce((acc, s) => acc + s.length + 6, 0);
  const repeatsPerHalf = Math.min(8, Math.max(3, Math.ceil(180 / Math.max(24, combinedLength))));
  const halfCharCount = combinedLength * repeatsPerHalf;
  const durationSeconds = Math.max(
    18,
    Math.round((halfCharCount / 100) * (SPEED_SECONDS_PER_100_CHARS[speed] ?? 12.5))
  );

  const renderGroup = (isDuplicateGroup: boolean) => (
    <div
      className={`flex items-center shrink-0 ${isDuplicateGroup ? 'rosanfer-marquee-duplicate' : ''}`}
      aria-hidden={isDuplicateGroup || undefined}
    >
      {Array.from({ length: repeatsPerHalf }).map((_, repeatIdx) => {
        const isDuplicateCopy = isDuplicateGroup || repeatIdx > 0;
        return (
          <div
            key={repeatIdx}
            className={`flex items-center shrink-0 ${isDuplicateCopy ? 'rosanfer-marquee-duplicate' : ''}`}
            aria-hidden={isDuplicateCopy || undefined}
          >
            {segments.map((segment, segIdx) => (
              <span
                key={`${repeatIdx}-${segIdx}`}
                className="inline-flex items-center whitespace-nowrap shrink-0"
              >
                <span
                  className={
                    segIdx === 0
                      ? 'font-semibold text-[#2C362D]'
                      : 'font-medium text-[#465748]'
                  }
                >
                  {segment}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-5 sm:mx-7 text-[#D49A89] text-[10px] leading-none select-none"
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Aviso importante de pedidos"
      tabIndex={isPreview ? -1 : 0}
      className={`rosanfer-marquee-container no-print w-full bg-[#F7F1E8] border-y border-[#5C715E]/15 text-[#2C362D] overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C715E]/40 ${
        isPreview ? 'rounded-xl border' : ''
      }`}
    >
      <div className="rosanfer-marquee-mask w-full py-2 px-2">
        <div
          className="rosanfer-marquee-track text-[12px] sm:text-[13px] leading-tight tracking-[0.015em]"
          style={
            {
              '--marquee-duration': `${durationSeconds}s`,
            } as React.CSSProperties
          }
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </div>
  );
};
