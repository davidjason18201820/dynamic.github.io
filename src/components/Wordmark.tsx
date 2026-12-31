import React from 'react';

interface WordmarkProps {
  /** Use light text on #111318 night surfaces, dark text on #F7F8FA / #FFFFFF day surfaces */
  tone?: 'dark' | 'light';
  /** Pulses the cobalt period only while the AI is actively speaking or working */
  isAiWorking?: boolean;
  sizeClass?: string;
}

export function Wordmark({
  tone = 'dark',
  isAiWorking = false,
  sizeClass = 'text-[22px]',
}: WordmarkProps) {
  const textColor = tone === 'light' ? 'text-[#FFFFFF]' : 'text-[#111318]';

  return (
    <span
      className={`inline-flex items-baseline whitespace-nowrap shrink-0 font-[family-name:var(--font-wordmark)] font-bold tracking-[-0.03em] leading-none select-none ${sizeClass} ${textColor}`}
    >
      DYNAMIC
      <span
        aria-hidden="true"
        className={`text-[#365CFF] ${isAiWorking ? 'wordmark-period-active' : ''}`}
      >
        .
      </span>
    </span>
  );
}
