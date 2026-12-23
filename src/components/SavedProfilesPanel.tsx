import { useMemo, useState } from 'react';
import { Copy, Search, Trash2, Upload } from 'lucide-react';
import { type SensitivityProfile } from '../data/devices';
import { getStyleLabel } from '../utils/sensitivity';

interface SavedProfilesPanelProps {
  profiles: SensitivityProfile[];
  onLoad: (index: number) => void;
  onCopy: (profile: SensitivityProfile) => void;
  onDelete: (index: number) => void;
}

export function SavedProfilesPanel({
  profiles,
  onLoad,
  onCopy,
  onDelete,
}: SavedProfilesPanelProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profiles
      .map((profile, index) => ({ profile, index }))
      .filter(({ profile }) => {
        if (!q) return true;
        return `${profile.brand} ${profile.model} ${profile.game} ${getStyleLabel(profile.style)}`
          .toLowerCase()
          .includes(q);
      });
  }, [profiles, query]);

  return (
    <section
      id="saved"
      className="rounded-2xl border border-[#212d45] bg-[#0d1320] p-6 sm:p-7"
    >
      <div className="mb-5 flex flex-col gap-4 border-b border-[#1c263b] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-3">
          <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
            Saved profiles
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#7d8da8]">
            {profiles.length} / 15 stored locally
          </span>
        </div>

        {profiles.length > 2 && (
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7d9c]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter saved devices…"
              aria-label="Filter saved profiles"
              className="h-9 w-full rounded-lg border border-[#2a3854] bg-[#080d18] pl-9 pr-3 text-xs text-[#edf2fc] placeholder:text-[#5c6d8a] focus:border-[#3de4d2] focus:outline-none"
            />
          </div>
        )}
      </div>

      {profiles.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-[#cad5ea]">
            No saved profiles yet
          </p>
          <p className="mt-1.5 text-xs text-[#7d8da8]">
            Generate a starting profile and select Save profile to keep it in
            this browser for quick switching.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-sm text-[#9aa9c4]">
            No saved profiles match “{query}”.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1c263b] text-xs font-medium text-[#7d8da8]">
                <th className="py-2.5 pr-4 font-medium">Device</th>
                <th className="px-3 py-2.5 font-medium">Game · Style</th>
                <th className="px-3 py-2.5 text-right font-medium">DPI</th>
                <th className="px-3 py-2.5 text-right font-medium">Gen</th>
                <th className="px-3 py-2.5 text-right font-medium">Red Dot</th>
                <th className="px-3 py-2.5 text-right font-medium">2X / 4X</th>
                <th className="py-2.5 pl-4 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#172133]">
              {filtered.map(({ profile, index }) => (
                <tr
                  key={`${profile.brand}-${profile.model}-${profile.createdAt ?? index}`}
                  className="transition-colors hover:bg-[#121a2c]"
                >
                  <td className="py-3.5 pr-4 font-medium text-[#edf2fc]">
                    {profile.brand} {profile.model}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#9aa9c4] whitespace-nowrap">
                    {profile.game}
                    <span className="mx-1.5 text-[#445575]" aria-hidden="true">·</span>
                    {getStyleLabel(profile.style)}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-[#cad5ea]">
                    {profile.dpi}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-sm font-semibold tabular-nums text-[#3de4d2]">
                    {profile.values.General}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-[#cad5ea]">
                    {profile.values['Red Dot']}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-[#cad5ea] whitespace-nowrap">
                    {profile.values['2X Scope']} / {profile.values['4X Scope']}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onLoad(index)}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-[#2d3e5e] bg-[#141e33] px-2.5 text-xs font-medium text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => onCopy(profile)}
                        aria-label={`Copy ${profile.brand} ${profile.model} settings`}
                        title="Copy settings"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2d3e5e] bg-[#141e33] text-[#9aa9c4] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(index)}
                        aria-label={`Delete ${profile.brand} ${profile.model} profile`}
                        title="Delete profile"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#3f2933] bg-[#1e131a] text-[#d695a6] transition-colors hover:bg-[#2c1b24] hover:text-[#f5c0ce] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
