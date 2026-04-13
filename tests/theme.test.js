import { getTheme, resolveTheme, isComponentSupported } from '../src/server/themes/themeProvider.js';

describe('Theme provider', () => {
  test('loads gds theme', () => {
    const theme = getTheme('gds');
    expect(theme.key).toBe('gds');
    expect(theme.displayName).toBe('GOV.UK Frontend');
  });

  test('throws for unknown theme', () => {
    expect(() => getTheme('nonexistent')).toThrow('Unknown theme: nonexistent');
  });

  test('resolveTheme with no variant returns base', () => {
    const theme = resolveTheme('gds', null);
    expect(theme.key).toBe('gds');
  });

  test('resolveTheme with variant returns merged theme', () => {
    const theme = resolveTheme('gds', 'moj');
    expect(theme.key).toBe('moj');
  });

  test('isComponentSupported returns true for supported component', () => {
    expect(isComponentSupported('gds', 'text')).toBe(true);
  });

  test('isComponentSupported returns false for unknown theme', () => {
    expect(isComponentSupported('unknown', 'text')).toBe(false);
  });

  test('all theme adapters have required fields', () => {
    for (const key of ['gds', 'moj', 'dwp', 'hmrc', 'selfDefined']) {
      const theme = getTheme(key);
      expect(theme.key).toBe(key);
      expect(theme.displayName).toBeDefined();
      expect(Array.isArray(theme.supportedComponents)).toBe(true);
    }
  });
});
