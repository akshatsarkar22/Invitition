interface OrnamentalDividerProps {
  className?: string;
  width?: 'sm' | 'md' | 'lg';
}

export function OrnamentalDivider({
  className = '',
  width = 'md',
}: OrnamentalDividerProps) {
  const maxWidth =
    width === 'sm' ? 'max-w-[180px]' : width === 'lg' ? 'max-w-[380px]' : 'max-w-[280px]';

  return (
    <div
      className={`mx-auto flex items-center justify-center gap-3 ${maxWidth} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A46D]/75 to-[#C5A46D]" />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#C5A46D]"
      >
        <path
          d="M17 1.5C15.5 4.8 14.3 7.2 14.3 9C14.3 10.8 15.5 13.2 17 16.5C18.5 13.2 19.7 10.8 19.7 9C19.7 7.2 18.5 4.8 17 1.5Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="#EBC9CE"
          fillOpacity="0.45"
        />
        <path
          d="M14 9.2C10.8 6.8 7.5 6.4 4.5 9C7.5 11.6 10.8 11.2 14 9.2Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#9BA88C"
          fillOpacity="0.28"
        />
        <path
          d="M20 9.2C23.2 6.8 26.5 6.4 29.5 9C26.5 11.6 23.2 11.2 20 9.2Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#9BA88C"
          fillOpacity="0.28"
        />
        <circle cx="1.8" cy="9" r="1.2" fill="currentColor" />
        <circle cx="32.2" cy="9" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A46D]/75 to-[#C5A46D]" />
    </div>
  );
}

export function CornerOrnament({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const rotation =
    position === 'top-left'
      ? ''
      : position === 'top-right'
        ? 'scale-x-[-1]'
        : position === 'bottom-left'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';

  const placement =
    position === 'top-left'
      ? 'top-3 left-3'
      : position === 'top-right'
        ? 'top-3 right-3'
        : position === 'bottom-left'
          ? 'bottom-3 left-3'
          : 'bottom-3 right-3';

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute h-9 w-9 text-[#C5A46D]/75 sm:h-11 sm:w-11 ${placement} ${rotation}`}
    >
      <path d="M2 2H26C19 2 14 7 14 14C7 14 2 19 2 26V2Z" stroke="currentColor" strokeWidth="0.9" fill="#EBC9CE" fillOpacity="0.16" />
      <path d="M2 2C10 2 18 2 26 2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2 2C2 10 2 18 2 26" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 7C13 7 17 11 19 16" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.7" />
      <path d="M7 7C7 13 11 17 16 19" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.7" />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" />
      <circle cx="32" cy="4" r="1.1" fill="#B77B85" fillOpacity="0.7" />
      <circle cx="4" cy="32" r="1.1" fill="#9BA88C" fillOpacity="0.8" />
    </svg>
  );
}
