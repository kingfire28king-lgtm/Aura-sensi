import {
  PLAY_STYLES,
  TOUCH_PREFERENCES,
  type PlayStyle,
  type TouchPreference,
} from '../data/devices';

interface TuningPanelProps {
  style: PlayStyle;
  dpiInput: string;
  touch: TouchPreference;
  fireButton: number;
  onStyleChange: (style: PlayStyle) => void;
  onDpiChange: (dpi: string) => void;
  onTouchChange: (touch: TouchPreference) => void;
  onFireButtonChange: (size: number) => void;
}

export function TuningPanel({
  style,
  dpiInput,
  touch,
  fireButton,
  onStyleChange,
  onDpiChange,
  onTouchChange,
  onFireButtonChange,
}: TuningPanelProps) {
  const activeStyleMeta = PLAY_STYLES.find((s) => s.value === style);

  return (
    <section className="rounded-2xl border border-[#212d45] bg-[#0d1320] p-6 sm:p-7">
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#1c263b] pb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
          02. Tune your profile
        </h2>
        <span className="text-xs text-[#7d8da8] whitespace-nowrap shrink-0">
          Baseline DPI 440
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="style-select"
            className="mb-2 block text-xs font-medium text-[#9aa9c4]"
          >
            Playing style
          </label>
          <select
            id="style-select"
            value={style}
            onChange={(e) => onStyleChange(e.target.value as PlayStyle)}
            className="h-11 w-full rounded-lg border border-[#2a3854] bg-[#080d18] px-3.5 text-sm text-[#edf2fc] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none"
          >
            {PLAY_STYLES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          {activeStyleMeta && (
            <p className="mt-2 text-xs text-[#7d8da8]">{activeStyleMeta.note}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-medium text-[#9aa9c4]">
            Touch preference
          </span>
          <div
            role="group"
            aria-label="Select touch preference"
            className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#080d18] p-1"
          >
            {TOUCH_PREFERENCES.map((pref) => {
              const active = touch === pref.value;
              return (
                <button
                  key={pref.value}
                  type="button"
                  onClick={() => onTouchChange(pref.value)}
                  className={`flex h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1a263e] text-[#3de4d2] border border-[#2c435f]'
                      : 'text-[#8c9cb8] hover:text-[#edf2fc] border border-transparent'
                  }`}
                >
                  <span className="truncate">{pref.label}</span>
                  <span className="hidden sm:inline font-mono text-[11px] opacity-75 tabular-nums">
                    {pref.delta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="dpi-input"
            className="mb-2 block text-xs font-medium text-[#9aa9c4]"
          >
            DPI (optional — manual)
          </label>
          <input
            id="dpi-input"
            type="number"
            min={200}
            max={1000}
            value={dpiInput}
            onChange={(e) => onDpiChange(e.target.value)}
            placeholder="Enter DPI, e.g. 480"
            className="h-11 w-full rounded-lg border border-[#2a3854] bg-[#080d18] px-3.5 font-mono text-sm tabular-nums text-[#edf2fc] placeholder:font-sans placeholder:text-[#5c6d8a] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="fire-input"
              className="text-xs font-medium text-[#9aa9c4]"
            >
              Fire button size (%)
            </label>
            <span className="font-mono text-xs font-medium tabular-nums text-[#3de4d2]">
              {fireButton}%
            </span>
          </div>
          <div className="flex h-11 items-center gap-3">
            <input
              type="range"
              aria-label="Fire button size slider"
              min={10}
              max={100}
              value={fireButton}
              onChange={(e) => onFireButtonChange(Number(e.target.value))}
              className="sensi-range flex-1"
            />
            <input
              id="fire-input"
              type="number"
              min={10}
              max={100}
              value={fireButton}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (Number.isFinite(n)) {
                  onFireButtonChange(Math.max(10, Math.min(100, Math.round(n))));
                }
              }}
              className="h-11 w-20 rounded-lg border border-[#2a3854] bg-[#080d18] px-2.5 text-center font-mono text-sm tabular-nums text-[#edf2fc] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <p className="mt-5 border-t border-[#1c263b] pt-4 text-xs leading-relaxed text-[#7d8da8]">
        Leave DPI blank if you do not know it. The generator uses a neutral 440
        baseline instead of claiming to detect it automatically.
      </p>
    </section>
  );
}
