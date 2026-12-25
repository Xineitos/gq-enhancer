/**
 * Light / dark switch: a recessed track with a raised round knob, left for light and right for dark.
 * The look (.theme-switch in globals.css) follows the .dark class on <html>, so it's right on first paint.
 */
export default function ThemeSwitch({ dark, onToggle, labels = false }: { dark: boolean; onToggle: () => void; labels?: boolean }) {
  const label = "hidden lg:block text-[10px] leading-[1.1] font-bold uppercase tracking-[0.02em] text-[#6b7080] dark:text-[#9499aa] select-none";
  return (
    <span className="inline-flex items-center gap-2.5">
      {labels && (
        <span className={`${label} text-right`} aria-hidden>
          Light
          <br />
          mode
        </span>
      )}
      <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={onToggle} className="theme-switch">
        <span className="theme-switch-knob" aria-hidden />
      </button>
      {labels && (
        <span className={label} aria-hidden>
          Dark
          <br />
          mode
        </span>
      )}
    </span>
  );
}
