import { useEffect, useRef, useState } from 'react';
import { Activity, Cpu } from 'lucide-react';

interface DiagnosticsEntry {
  label: string;
  value: string;
}

interface NavigatorWithExtras extends Navigator {
  deviceMemory?: number;
  userAgentData?: {
    platform?: string;
  };
}

export function DiagnosticsPanel() {
  const [entries, setEntries] = useState<DiagnosticsEntry[] | null>(null);
  const [hzEstimate, setHzEstimate] = useState<number | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const detectDevice = () => {
    const nav = navigator as NavigatorWithExtras;
    const scr = window.screen;
    setEntries([
      { label: 'Screen (CSS px)', value: `${scr.width} × ${scr.height}` },
      {
        label: 'Pixel ratio',
        value: window.devicePixelRatio ? `${window.devicePixelRatio}x` : 'Unavailable',
      },
      {
        label: 'Platform',
        value: nav.userAgentData?.platform || nav.platform || 'Not exposed',
      },
      {
        label: 'Logical CPU threads',
        value: nav.hardwareConcurrency ? String(nav.hardwareConcurrency) : 'Not exposed',
      },
      {
        label: 'Approx. memory',
        value: nav.deviceMemory ? `${nav.deviceMemory} GB` : 'Not exposed',
      },
      {
        label: 'Touch points',
        value:
          typeof nav.maxTouchPoints === 'number'
            ? String(nav.maxTouchPoints)
            : 'Not exposed',
      },
    ]);
  };

  const measureRefreshRate = () => {
    if (measuring) return;
    setMeasuring(true);
    setProgress(0);
    setHzEstimate(null);

    const start = performance.now();
    const duration = 1200;
    let frames = 0;

    const step = (now: number) => {
      frames += 1;
      const elapsed = now - start;
      setProgress(Math.min(100, Math.round((elapsed / duration) * 100)));

      if (elapsed >= duration) {
        const estimated = Math.round((frames * 1000) / elapsed);
        setHzEstimate(estimated);
        setMeasuring(false);
        setProgress(100);
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <section
      id="diagnostics"
      className="rounded-2xl border border-[#212d45] bg-[#0d1320] p-6 sm:p-7"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#1c263b] pb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
          04. Browser device diagnostics
        </h2>
        <span className="text-xs text-[#7d8da8] whitespace-nowrap shrink-0">
          Client APIs only
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-xs font-medium text-[#9aa9c4]">
              Available device information
            </h3>
          </div>
          {entries ? (
            <dl className="divide-y divide-[#1a2438]">
              {entries.map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <dt className="text-[#8c9cb8]">{entry.label}</dt>
                  <dd className="font-mono font-medium tabular-nums text-[#edf2fc] text-right">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="rounded-lg bg-[#080d18] p-4 text-xs leading-relaxed text-[#7d8da8]">
              Tap Detect device info to inspect the dimensions, threads, and
              touch values exposed by your browser.
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h3 className="mb-3 text-xs font-medium text-[#9aa9c4]">
              Refresh-rate estimate
            </h3>
            <div className="rounded-lg bg-[#080d18] p-4">
              {measuring ? (
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-[#9aa9c4]">
                      Sampling animation frames…
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#3de4d2]">
                      {progress}%
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1a253a]">
                    <div
                      className="h-full w-full origin-left rounded-full bg-[#3de4d2] transition-transform duration-75"
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>
                </div>
              ) : hzEstimate !== null ? (
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold tabular-nums text-[#3de4d2]">
                      {hzEstimate}
                    </span>
                    <span className="font-mono text-sm text-[#8c9cb8]">Hz</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8c9cb8]">
                    Browser animation estimate (not a verified display panel
                    spec).
                  </p>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-[#7d8da8]">
                  Not measured yet. Runs a 1.2-second frame timing check in this
                  browser tab.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={detectDevice}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#324364] bg-[#141e33] px-4 text-xs font-semibold text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Cpu className="h-4 w-4" aria-hidden="true" />
          Detect device info
        </button>
        <button
          type="button"
          onClick={measureRefreshRate}
          disabled={measuring}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#324364] bg-[#141e33] px-4 text-xs font-semibold text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] disabled:cursor-wait disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Activity className="h-4 w-4" aria-hidden="true" />
          {measuring ? 'Measuring…' : 'Estimate screen refresh'}
        </button>
      </div>

      <p className="mt-5 border-t border-[#1c263b] pt-4 text-xs leading-relaxed text-[#7d8da8]">
        Browser diagnostics may expose screen dimensions, pixel ratio, platform,
        logical CPU threads, and approximate memory. Exact CPU/GPU model,
        physical DPI, panel refresh rate, and touch sampling rate are not
        reliably available to websites.
      </p>
    </section>
  );
}
