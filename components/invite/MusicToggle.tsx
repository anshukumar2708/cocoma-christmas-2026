interface MusicToggleProps {
  on: boolean;
  onToggle: () => void;
}

/** Floating mute / unmute control for the Jingle Bells soundtrack. */
export function MusicToggle({ on, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? "Mute music" : "Unmute music"}
      title={on ? "Mute music" : "Unmute music"}
      className={`music-btn fixed right-4 z-50 grid size-12 cursor-pointer place-items-center rounded-full text-yellow sm:right-6 ${
        on ? "is-on" : ""
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="orb-icon size-[22px]"
      >
        <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" fillOpacity={0.15} />
        {on ? (
          <>
            <path d="M15.5 9a4.2 4.2 0 0 1 0 6" />
            <path d="M18.2 6.5a8 8 0 0 1 0 11" />
          </>
        ) : (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
