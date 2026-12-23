import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  DEVICES,
  type GameTitle,
  type PlayStyle,
  type SensitivityProfile,
  type TouchPreference,
} from './data/devices';
import {
  buildProfile,
  formatProfileForCopy,
  loadSavedProfiles,
  persistSavedProfiles,
} from './utils/sensitivity';
import { DevicePanel } from './components/DevicePanel';
import { TuningPanel } from './components/TuningPanel';
import { ScreenshotPanel } from './components/ScreenshotPanel';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { SensitivityPanel } from './components/SensitivityPanel';
import { SavedProfilesPanel } from './components/SavedProfilesPanel';

export default function App() {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [game, setGame] = useState<GameTitle>('Free Fire');
  const [style, setStyle] = useState<PlayStyle>('balanced');
  const [touch, setTouch] = useState<TouchPreference>('normal');
  const [dpiInput, setDpiInput] = useState('');
  const [fireButton, setFireButton] = useState(50);

  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string | null>(null);

  const [currentProfile, setCurrentProfile] = useState<SensitivityProfile | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SensitivityProfile[]>(() =>
    loadSavedProfiles(),
  );
  const [statusMessage, setStatusMessage] = useState(
    'Select your device and generate a starting profile.',
  );
  const [justCopied, setJustCopied] = useState(false);

  useEffect(() => {
    if (!justCopied) return;
    const timer = window.setTimeout(() => setJustCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [justCopied]);

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setModel('');
  };

  const handleScreenshotSelect = (file: File | null) => {
    if (!file) {
      setScreenshotUrl(null);
      setScreenshotName(null);
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setScreenshotUrl(nextUrl);
    setScreenshotName(file.name);
  };

  const generateProfile = (): SensitivityProfile | null => {
    const resolvedModel = customModel.trim() || model;
    if (!brand || !resolvedModel) {
      setStatusMessage('Please choose a brand and model, or type your model name.');
      document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return null;
    }

    const generated = buildProfile({
      brand,
      model: resolvedModel,
      game,
      style,
      touch,
      dpiInput,
      fireButton,
    });
    setCurrentProfile(generated);
    setStatusMessage('Profile generated. Try it in Training Ground and fine-tune.');
    return generated;
  };

  const copyProfileText = async (target: SensitivityProfile) => {
    const text = formatProfileForCopy(target);
    try {
      await navigator.clipboard.writeText(text);
      setJustCopied(true);
      setStatusMessage('Settings copied to clipboard.');
    } catch {
      setStatusMessage(text);
    }
  };

  const handleCopyCurrent = async () => {
    const target = currentProfile ?? generateProfile();
    if (!target) return;
    await copyProfileText(target);
  };

  const handleSaveCurrent = () => {
    const target = currentProfile ?? generateProfile();
    if (!target) return;
    const next = [target, ...savedProfiles].slice(0, 15);
    setSavedProfiles(next);
    persistSavedProfiles(next);
    setStatusMessage('Profile saved in this browser.');
  };

  const handleExportCurrent = () => {
    const target = currentProfile ?? generateProfile();
    if (!target) return;
    const blob = new Blob([JSON.stringify(target, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aura-sensi-${target.brand.toLowerCase().replace(/\s+/g, '-')}-profile.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported profile JSON.');
  };

  const handleReset = () => {
    setBrand('');
    setModel('');
    setCustomModel('');
    setGame('Free Fire');
    setStyle('balanced');
    setTouch('normal');
    setDpiInput('');
    setFireButton(50);
    setScreenshotUrl(null);
    setScreenshotName(null);
    setCurrentProfile(null);
    setJustCopied(false);
    setStatusMessage('Reset complete.');
  };

  const handleLoadSaved = (index: number) => {
    const profile = savedProfiles[index];
    if (!profile) return;
    const knownModels = DEVICES[profile.brand] ?? [];
    setBrand(profile.brand);
    if (knownModels.includes(profile.model)) {
      setModel(profile.model);
      setCustomModel('');
    } else {
      setModel('');
      setCustomModel(profile.model);
    }
    setGame(profile.game);
    setStyle(profile.style);
    setTouch(profile.touch ?? 'normal');
    setDpiInput(profile.dpiIsManual === false ? '' : String(profile.dpi));
    setFireButton(profile.fireButton);
    setCurrentProfile(profile);
    setStatusMessage(`Loaded saved profile for ${profile.brand} ${profile.model}.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSaved = (index: number) => {
    const removed = savedProfiles[index];
    const next = savedProfiles.filter((_, i) => i !== index);
    setSavedProfiles(next);
    persistSavedProfiles(next);
    if (removed) {
      setStatusMessage(`Removed ${removed.brand} ${removed.model} from saved profiles.`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Top Bar Contract: 1-line brand, concise nav links, 1 primary action */}
      <header className="sticky top-0 z-30 border-b border-[#1c263b] bg-[#070a12]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-8 px-4 sm:px-6">
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-[0.14em] text-[#edf2fc] whitespace-nowrap shrink-0"
          >
            AURA SENSI
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-7 text-sm font-medium text-[#9aa9c4] sm:flex"
          >
            <a
              href="#lab"
              className="transition-colors hover:text-[#edf2fc] whitespace-nowrap shrink-0"
            >
              Lab
            </a>
            <a
              href="#diagnostics"
              className="transition-colors hover:text-[#edf2fc] whitespace-nowrap shrink-0"
            >
              Diagnostics
            </a>
            <a
              href="#saved"
              className="transition-colors hover:text-[#edf2fc] whitespace-nowrap shrink-0"
            >
              Saved
            </a>
          </nav>

          <button
            type="button"
            onClick={generateProfile}
            className="h-9 rounded-lg bg-[#3de4d2] px-4 text-xs font-semibold text-[#061217] transition-colors hover:bg-[#5cece0] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Generate
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1180px] px-4 pb-16 pt-10 sm:px-6 sm:pt-12">
        {/* Hero */}
        <section className="mb-10 max-w-3xl">
          <p className="mb-2 text-xs font-medium text-[#3de4d2]">
            Free Fire · Free Fire MAX · Device sensitivity lab
          </p>
          <h1
            className="font-display text-4xl font-bold tracking-tight text-[#f4f7ff] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Calibrate a clean starting sensitivity for your device.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa9c4] sm:text-[15px]">
            Select your phone model, adjust DPI and play style preferences, and
            inspect browser-exposed diagnostics to generate a repeatable baseline
            for Training Ground testing.
          </p>
        </section>

        {/* Main Workbench */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <DevicePanel
              brand={brand}
              model={model}
              customModel={customModel}
              game={game}
              onBrandChange={handleBrandChange}
              onModelChange={setModel}
              onCustomModelChange={setCustomModel}
              onGameChange={setGame}
            />

            <TuningPanel
              style={style}
              dpiInput={dpiInput}
              touch={touch}
              fireButton={fireButton}
              onStyleChange={setStyle}
              onDpiChange={setDpiInput}
              onTouchChange={setTouch}
              onFireButtonChange={setFireButton}
            />

            <ScreenshotPanel
              previewUrl={screenshotUrl}
              fileName={screenshotName}
              onSelectFile={handleScreenshotSelect}
            />

            <DiagnosticsPanel />
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <SensitivityPanel
              profile={currentProfile}
              statusMessage={statusMessage}
              justCopied={justCopied}
              onGenerate={generateProfile}
              onCopy={handleCopyCurrent}
              onSave={handleSaveCurrent}
              onExport={handleExportCurrent}
              onReset={handleReset}
            />
          </aside>
        </div>

        {/* Saved Profiles */}
        <div className="mt-6">
          <SavedProfilesPanel
            profiles={savedProfiles}
            onLoad={handleLoadSaved}
            onCopy={copyProfileText}
            onDelete={handleDeleteSaved}
          />
        </div>

        {/* Honest Device Data Advisory (full hairline border, no thick left accent stripe) */}
        <aside className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#594726] bg-[#1a160f] p-5 text-xs leading-relaxed text-[#ecd399]">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#e5b85b]"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-[#f7e5b8]">
              Honest device data:
            </strong>{' '}
            Selecting a model does not grant a website access to a phone&apos;s
            real CPU, GPU, RAM, DPI, or refresh rate. This app does not invent
            hardware specifications. Sensitivity values are estimates for
            testing, not guaranteed headshots or official Garena settings. Test
            in Training Ground and adjust to your control.
          </p>
        </aside>

        <footer className="mt-10 border-t border-[#182135] pt-6 text-center text-xs text-[#6d7f9c]">
          AURA SENSI · Independent fan-made tool · Not affiliated with Garena or
          phone manufacturers
        </footer>
      </main>
    </div>
  );
}
