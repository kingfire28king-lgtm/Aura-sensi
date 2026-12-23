import {
  type GameTitle,
  type PlayStyle,
  type SensitivityProfile,
  type SensitivityValues,
  type TouchPreference,
} from '../data/devices';

const STORAGE_KEY = 'auraSensiProfiles';
const MAX_SAVED_PROFILES = 15;

const STYLE_OFFSET: Record<PlayStyle, number> = {
  balanced: 0,
  onetap: 3,
  drag: 5,
  rush: 4,
  sniper: -5,
};

const TOUCH_OFFSET: Record<TouchPreference, number> = {
  normal: 0,
  quick: 2,
  control: -3,
};

function clampSensitivity(value: number): number {
  return Math.round(Math.max(30, Math.min(100, value)));
}

export function clampDpi(raw: string | number): { dpi: number; isManual: boolean } {
  const parsed = typeof raw === 'number' ? raw : Number(raw);
  const isManual = raw !== '' && Number.isFinite(parsed) && parsed > 0;
  const baseDpi = isManual ? parsed : 440;
  return {
    dpi: Math.max(200, Math.min(1000, Math.round(baseDpi))),
    isManual,
  };
}

export function calculateSensitivity(params: {
  dpiInput: string | number;
  style: PlayStyle;
  touch: TouchPreference;
}): { values: SensitivityValues; dpi: number; dpiIsManual: boolean } {
  const { dpi, isManual } = clampDpi(params.dpiInput);
  const base = 94 - (dpi - 440) * 0.025;
  const styleAdd = STYLE_OFFSET[params.style];
  const touchAdd = TOUCH_OFFSET[params.touch];
  const add = styleAdd + touchAdd;

  return {
    dpi,
    dpiIsManual: isManual,
    values: {
      General: clampSensitivity(base + add),
      'Red Dot': clampSensitivity(base + add - 3),
      '2X Scope': clampSensitivity(base + add - 10),
      '4X Scope': clampSensitivity(base + add - 18),
      Sniper: clampSensitivity(58 + add),
      'Free Look': clampSensitivity(75 + touchAdd),
    },
  };
}

export function buildProfile(params: {
  brand: string;
  model: string;
  game: GameTitle;
  style: PlayStyle;
  touch: TouchPreference;
  dpiInput: string;
  fireButton: number;
}): SensitivityProfile {
  const { values, dpi, dpiIsManual } = calculateSensitivity({
    dpiInput: params.dpiInput,
    style: params.style,
    touch: params.touch,
  });

  return {
    brand: params.brand,
    model: params.model,
    game: params.game,
    style: params.style,
    touch: params.touch,
    dpi,
    dpiIsManual,
    fireButton: Math.max(10, Math.min(100, Math.round(params.fireButton || 50))),
    values,
    createdAt: new Date().toISOString(),
  };
}

export function formatProfileForCopy(profile: SensitivityProfile): string {
  const lines = Object.entries(profile.values).map(([k, v]) => `${k}: ${v}`);
  return [
    `AURA SENSI — ${profile.brand} ${profile.model} — ${profile.game}`,
    ...lines,
    `Fire Button: ${profile.fireButton}%`,
    `DPI: ${profile.dpi}${profile.dpiIsManual === false ? ' (neutral baseline)' : ''}`,
  ].join('\n');
}

export function loadSavedProfiles(): SensitivityProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SensitivityProfile =>
        item &&
        typeof item === 'object' &&
        typeof item.brand === 'string' &&
        typeof item.model === 'string' &&
        item.values &&
        typeof item.values === 'object',
    );
  } catch {
    return [];
  }
}

export function persistSavedProfiles(profiles: SensitivityProfile[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles.slice(0, MAX_SAVED_PROFILES)));
  } catch {
    // Ignore storage quota or private-mode errors silently
  }
}

export function getStyleLabel(style: PlayStyle): string {
  const map: Record<PlayStyle, string> = {
    balanced: 'Balanced',
    onetap: 'One-tap headshot',
    drag: 'Drag headshot',
    rush: 'Rush / close range',
    sniper: 'Sniper / precision',
  };
  return map[style] ?? style;
}

export function getTouchLabel(touch?: TouchPreference): string {
  if (!touch) return 'Normal';
  const map: Record<TouchPreference, string> = {
    normal: 'Normal',
    quick: 'Quick response',
    control: 'More control',
  };
  return map[touch] ?? 'Normal';
}
