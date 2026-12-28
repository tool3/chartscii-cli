import { PRESETS, PRESET_NAMES, gradient } from 'grfti';

const SWATCH = '█'.repeat(24);

export const isPreset = (value: string): boolean =>
  (PRESET_NAMES as readonly string[]).includes(value.trim().toLowerCase());

export const listGradients = (): void => {
  console.log('Available gradient presets:\n');

  PRESET_NAMES.forEach((name) => {
    console.log(`  ${name.padEnd(11)} ${gradient(name)(SWATCH)}  ${PRESETS[name].colors.join(' ')}`);
  });

  console.log(`\nTotal: ${PRESET_NAMES.length} presets`);
  console.log('\nUse with: --color "gradient(sunset)" or --color "gradient(sunset:vertical)"');
};

export const validateColor = (value: string): void => {
  const trimmed = value.trim();
  if (!/^gradient\s*\(/i.test(trimmed)) return;

  try {
    gradient(trimmed);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid --color value ${JSON.stringify(trimmed)}: ${message}`);
  }
};
