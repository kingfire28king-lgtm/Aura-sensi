import { Bookmark, Check, Copy, Download, RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  SENSITIVITY_HINTS,
  SENSITIVITY_KEYS,
  type SensitivityProfile,
} from '../data/devices';
import { getStyleLabel, getTouchLabel } from '../utils/sensitivity';

interface SensitivityPanelProps {
  profile: SensitivityProfile | null;
  statusMessage: string;
  justCopied: boolean;
  onGenerate: () => void;
  onCopy: () => void;
  onSave: () => void;
  onExport: () => void;
  onReset: () => void;
}

export function SensitivityPanel({
  profile,
  statusMessage,
  justCopied,
  onGenerate,
  onCopy,
  onSave,
  onExport,
  onReset,
}: SensitivityPanelProps) {
  return (
    <section className="rounded-2xl border border-[#24344f] bg-[#0e1525] p-6 sm:p-7">
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#1c2840] pb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
          05. Generated sensitivity
        </h2>
        <span className="font-mono text-xs tabular-nums text-[#7d8da8] whitespace-nowrap shrink-0">
          30–100 scale
        </span>
      </div>

      {profile ? (
        <div className="mb-5 text-xs text-[#9aa9c4] leading-relaxed">
          <span className="font-semibold text-[#edf2fc]">
            {profile.brand} {profile.model}
          </span>
          <span className="mx-2 text-[#445575]" aria-hidden="true">·</span>
          <span>{profile.game}</span>
          <span className="mx-2 text-[#445575]" aria-hidden="true">·</span>
          <span>{getStyleLabel(profile.style)}</span>
          <span className="mx-2 text-[#445575]" aria-hidden="true">·</span>
          <span>{getTouchLabel(profile.touch)}</span>
          <span className="mx-2 text-[#445575]" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            DPI {profile.dpi}
            {profile.dpiIsManual === false ? ' (baseline)' : ''}
          </span>
          <span className="mx-2 text-[#445575]" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            Fire {profile.fireButton}%
          </span>
        </div>
      ) : (
        <p className="mb-5 text-xs leading-relaxed text-[#8c9cb8]">
          Select your brand and model on the left, then generate a starting
          sensitivity profile to inspect every scope value.
        </p>
      )}

      <div className="divide-y divide-[#1a243a]">
        {SENSITIVITY_KEYS.map((key) => {
          const value = profile ? profile.values[key] : null;
          const fraction = value !== null ? Math.max(0, Math.min(1, value / 100)) : 0;

          return (
            <div key={key} className="py-3.5 first:pt-1 last:pb-2">
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#e6edf9]">{key}</div>
                  <div className="text-[11px] text-[#7384a0]">
                    {SENSITIVITY_HINTS[key]}
                  </div>
                </div>
                <span
                  className={`font-mono text-2xl font-semibold tabular-nums leading-none ${
                    value !== null ? 'text-[#3de4d2]' : 'text-[#445470]'
                  }`}
                >
                  {value !== null ? value : '—'}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#182338]">
                <div
                  className="h-full w-full origin-left rounded-full bg-[#3de4d2] transition-transform duration-200 ease-out"
                  style={{ transform: `scaleX(${fraction})` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 space-y-2.5">
        <button
          type="button"
          onClick={onGenerate}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3de4d2] px-5 text-sm font-semibold text-[#061217] transition-colors hover:bg-[#5cece0] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Generate sensitivity
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#2d3e5e] bg-[#131d31] px-3 text-xs font-medium text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {justCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#3de4d2]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy all
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSave}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#2d3e5e] bg-[#131d31] px-3 text-xs font-medium text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            Save profile
          </button>

          <button
            type="button"
            onClick={onExport}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#2d3e5e] bg-[#131d31] px-3 text-xs font-medium text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#442c37] bg-[#21151d] px-3 text-xs font-medium text-[#f2aec0] transition-colors hover:bg-[#2c1c26] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-4 min-h-[1.25rem] border-t border-[#1c2840] pt-3.5 text-xs leading-relaxed text-[#9aa9c4]"
      >
        {statusMessage}
      </p>
    </section>
  );
}
