import { Smartphone } from 'lucide-react';
import {
  BRAND_OPTIONS,
  DEVICES,
  GAME_TITLES,
  type GameTitle,
} from '../data/devices';

interface DevicePanelProps {
  brand: string;
  model: string;
  customModel: string;
  game: GameTitle;
  onBrandChange: (brand: string) => void;
  onModelChange: (model: string) => void;
  onCustomModelChange: (custom: string) => void;
  onGameChange: (game: GameTitle) => void;
}

export function DevicePanel({
  brand,
  model,
  customModel,
  game,
  onBrandChange,
  onModelChange,
  onCustomModelChange,
  onGameChange,
}: DevicePanelProps) {
  const models = brand ? DEVICES[brand] ?? [] : [];
  const activeModel = customModel.trim() || model;

  return (
    <section
      id="lab"
      className="rounded-2xl border border-[#212d45] bg-[#0d1320] p-6 sm:p-7"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#1c263b] pb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
          01. Choose your device
        </h2>
        <span className="text-xs text-[#7d8da8] whitespace-nowrap shrink-0">
          Required
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="brand-select"
            className="mb-2 block text-xs font-medium text-[#9aa9c4]"
          >
            Brand
          </label>
          <select
            id="brand-select"
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#2a3854] bg-[#080d18] px-3.5 text-sm text-[#edf2fc] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none"
          >
            <option value="">Select brand</option>
            {BRAND_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="model-select"
            className="mb-2 block text-xs font-medium text-[#9aa9c4]"
          >
            Model
          </label>
          <select
            id="model-select"
            value={model}
            disabled={models.length === 0}
            onChange={(e) => onModelChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#2a3854] bg-[#080d18] px-3.5 text-sm text-[#edf2fc] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">
              {models.length ? 'Select model' : 'Select a brand first'}
            </option>
            {models.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="custom-model-input"
            className="mb-2 block text-xs font-medium text-[#9aa9c4]"
          >
            Or type model name
          </label>
          <input
            id="custom-model-input"
            type="text"
            value={customModel}
            onChange={(e) => onCustomModelChange(e.target.value)}
            placeholder="Example: OPPO K13 Turbo Pro 5G"
            className="h-11 w-full rounded-lg border border-[#2a3854] bg-[#080d18] px-3.5 text-sm text-[#edf2fc] placeholder:text-[#5c6d8a] transition-colors hover:border-[#3a4d72] focus:border-[#3de4d2] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-medium text-[#9aa9c4]">
            Game edition
          </span>
          <div
            role="group"
            aria-label="Select game edition"
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#080d18] p-1"
          >
            {GAME_TITLES.map((title) => {
              const active = game === title;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => onGameChange(title)}
                  className={`h-10 rounded-lg px-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1a263e] text-[#3de4d2] border border-[#2c435f]'
                      : 'text-[#8c9cb8] hover:text-[#edf2fc] border border-transparent'
                  }`}
                >
                  {title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 border-t border-[#1c263b] pt-4 text-xs leading-relaxed text-[#9aa9c4]">
        <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#6e81a1]" aria-hidden="true" />
        <p>
          {activeModel ? (
            <>
              <span className="font-medium text-[#edf2fc]">
                {brand ? `${brand} ` : ''}
                {activeModel}
              </span>{' '}
              selected. Verified hardware specifications are not bundled in this
              build.
            </>
          ) : (
            'Choose a brand and model. Hardware specifications are only shown when verified data is available.'
          )}
        </p>
      </div>
    </section>
  );
}
