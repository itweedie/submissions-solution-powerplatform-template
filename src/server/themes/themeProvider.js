import gds from './adapters/gds.js';
import moj from './adapters/moj.js';
import dwp from './adapters/dwp.js';
import hmrc from './adapters/hmrc.js';
import selfDefined from './adapters/selfDefined.js';

const adapters = { gds, moj, dwp, hmrc, selfDefined };

export function getTheme(key) {
  const theme = adapters[key];
  if (!theme) throw new Error(`Unknown theme: ${key}`);
  return theme;
}

export function resolveTheme(baseTheme, variantTheme) {
  const base = getTheme(baseTheme);
  if (!variantTheme) return base;
  const variant = getTheme(variantTheme);
  return { ...base, ...variant, key: variant.key };
}

export function isComponentSupported(themeKey, componentType) {
  const theme = adapters[themeKey];
  if (!theme) return false;
  if (theme.supportedComponents.includes(componentType)) return true;
  if (theme.fallbackStrategy === 'base' && theme.baseTheme) {
    return isComponentSupported(theme.baseTheme, componentType);
  }
  if (process.env.NODE_ENV !== 'production') {
    console.warn(`[ThemeProvider] Component '${componentType}' not supported by theme '${themeKey}'`);
  }
  return false;
}

export default { getTheme, resolveTheme, isComponentSupported };
