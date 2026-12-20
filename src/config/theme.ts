import { theme as antdTheme, type ThemeConfig } from 'antd';
import { palettes, type ThemeName } from '@/lib/theme';

/**
 * Ant Design (the booking form's date picker and notices) reads colours as
 * hex, so it takes them straight from content/theme.json, for whichever theme
 * is showing.
 */
const fontFamily = '"Geologica Variable", "Geologica", ui-sans-serif, system-ui, sans-serif';

/** A colour from the palette, with a fallback so a missing token never breaks the form. */
const tokens = (name: ThemeName) => {
  const p = palettes[name];
  const at = (key: string, fallback: string) => p[key] ?? fallback;
  return {
    paper: at('paper', '#0b211d'),
    paper2: at('paper-2', '#12312b'),
    paper3: at('paper-3', '#1c4038'),
    ink: at('ink', '#faf7ed'),
    ink2: at('ink-2', '#d4e1d9'),
    muted: at('muted', '#a9bfb5'),
    rule: at('rule', '#29483f'),
    field: at('field', '#829e91'),
    accent: at('accent', '#efbf72'),
    error: at('error', '#ff9d89'),
    success: at('success', '#8ddca9'),
  };
};

/** The paper colour at 72% opacity, for the dim behind drawers. */
function mask(hex: string): string {
  const value = Number.parseInt(hex.replace('#', ''), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, 0.72)`;
}

export function antdThemeConfig(name: ThemeName): ThemeConfig {
  const v = tokens(name);
  return {
    algorithm: name === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: v.accent,
      colorInfo: v.accent,
      colorSuccess: v.success,
      colorError: v.error,
      colorTextBase: v.ink,
      colorBgBase: v.paper,
      colorText: v.ink,
      colorTextSecondary: v.ink2,
      colorTextTertiary: v.muted,
      colorTextPlaceholder: v.muted,
      colorBgContainer: v.paper2,
      colorBgElevated: v.paper2,
      colorBgLayout: v.paper,
      colorBorder: v.field,
      colorBorderSecondary: v.rule,
      colorSplit: v.rule,
      fontFamily,
      fontSize: 16,
      borderRadius: 4,
      borderRadiusLG: 4,
      borderRadiusSM: 4,
      controlHeight: 44,
      controlHeightLG: 52,
      wireframe: false,
      motionDurationMid: '0.22s',
      motionDurationSlow: '0.42s',
      boxShadow: 'none',
      boxShadowSecondary: 'none',
    },
    components: {
      Form: { labelColor: v.ink, itemMarginBottom: 20, verticalLabelPadding: '0 0 8px' },
      Input: {
        activeShadow: 'none',
        errorActiveShadow: 'none',
        hoverBorderColor: v.ink2,
        activeBorderColor: v.accent,
        paddingInlineLG: 16,
      },
      Select: {
        activeOutlineColor: 'transparent',
        hoverBorderColor: v.ink2,
        activeBorderColor: v.accent,
        optionSelectedBg: v.paper3,
        optionActiveBg: v.paper3,
        optionSelectedColor: v.ink,
      },
      Drawer: { colorBgElevated: v.paper, colorBgMask: mask(v.paper) },
      DatePicker: { activeShadow: 'none', hoverBorderColor: v.ink2, activeBorderColor: v.accent, cellActiveWithRangeBg: v.paper3 },
      InputNumber: { activeShadow: 'none', hoverBorderColor: v.ink2, activeBorderColor: v.accent },
      Skeleton: { gradientFromColor: v.paper2, gradientToColor: v.paper3 },
      Notification: { colorBgElevated: v.paper2 },
    },
  };
}
