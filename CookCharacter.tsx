type Pose = 'cooking' | 'texting' | 'celebrating';

export function CookCharacter({
  pose,
  className = '',
  'aria-hidden': ariaHidden = true,
}: {
  pose: Pose;
  className?: string;
  'aria-hidden'?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={`h-full w-auto max-h-[140px] ${className}`}
      aria-hidden={ariaHidden}
    >
      <title>{pose} cook</title>
      {/* Head — warm terracotta circle */}
      <circle cx="60" cy="38" r="22" fill="#C44B2B" />
      {/* Chef hat — geometric */}
      <rect x="42" y="6" width="36" height="20" rx="6" fill="#F5E6C8" opacity="0.95" />
      <rect x="48" y="2" width="24" height="12" rx="4" fill="#E8A832" />
      {/* Body */}
      <path
        d="M35 65 Q60 58 85 65 L88 115 Q60 128 32 115 Z"
        fill="#C44B2B"
        opacity="0.9"
      />
      {/* Apron */}
      <path d="M45 72 L75 72 L72 118 L48 118 Z" fill="#F5E6C8" opacity="0.35" />

      {pose === 'cooking' && (
        <>
          <ellipse cx="28" cy="88" rx="10" ry="6" fill="#E8A832" opacity="0.9" />
          <rect x="22" y="70" width="14" height="22" rx="4" fill="#E8A832" />
        </>
      )}

      {pose === 'texting' && (
        <>
          <rect x="78" y="78" width="28" height="38" rx="5" fill="#0F0A05" stroke="#E8A832" strokeWidth="2" />
          <rect x="82" y="84" width="20" height="4" rx="1" fill="#F5E6C8" opacity="0.5" />
          <rect x="82" y="92" width="14" height="3" rx="1" fill="#F5E6C8" opacity="0.4" />
        </>
      )}

      {pose === 'celebrating' && (
        <>
          <path d="M20 50 L12 32 L28 42 Z" fill="#E8A832" />
          <path d="M100 50 L108 32 L92 42 Z" fill="#E8A832" />
          <circle cx="60" cy="22" r="4" fill="#E8A832" />
        </>
      )}
    </svg>
  );
}
