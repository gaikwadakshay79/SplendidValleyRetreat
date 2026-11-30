import { theme as antdTheme, type ThemeConfig } from 'antd';

/**
 * Ant Design reads colours as hex, so these are the Vantage tokens of
 * src/styles/globals.css converted from OKLCH. Change a colour there first,
 * then mirror it here.
 */
export const vantage = {
  paper: '#05170e',
  paper2: '#0a2116',
  paper3: '#122d1f',
  ink: '#f6f0e0',
  ink2: '#d3ceba',
  muted: '#a0a48f',
  rule: '#1e3729',
  rule2: '#334c3b',
  field: '#6e806a',
  accent: '#e3b662',
  accentHi: '#f1cc79',
  accentInk: '#1f1702',
  error: '#f68675',
  success: '#7ccd8e',
} as const;

const fontFamily = '"Geologica Variable", "Geologica", ui-sans-serif, system-ui, sans-serif';

export const antdThemeConfig: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    colorPrimary: vantage.accent,
    colorInfo: vantage.accent,
    colorSuccess: vantage.success,
    colorError: vantage.error,
    colorTextBase: vantage.ink,
    colorBgBase: vantage.paper,
    colorText: vantage.ink,
    colorTextSecondary: vantage.ink2,
    colorTextTertiary: vantage.muted,
    colorTextPlaceholder: vantage.muted,
    colorBgContainer: vantage.paper2,
    colorBgElevated: vantage.paper2,
    colorBgLayout: vantage.paper,
    colorBorder: vantage.field,
    colorBorderSecondary: vantage.rule,
    colorSplit: vantage.rule,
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
    Form: { labelColor: vantage.ink, itemMarginBottom: 20, verticalLabelPadding: '0 0 8px' },
    Input: {
      activeShadow: 'none',
      errorActiveShadow: 'none',
      hoverBorderColor: vantage.ink2,
      activeBorderColor: vantage.accent,
      paddingInlineLG: 16,
    },
    Select: {
      activeOutlineColor: 'transparent',
      hoverBorderColor: vantage.ink2,
      activeBorderColor: vantage.accent,
      optionSelectedBg: vantage.paper3,
      optionActiveBg: vantage.paper3,
      optionSelectedColor: vantage.ink,
    },
    Drawer: { colorBgElevated: vantage.paper, colorBgMask: 'rgba(5, 23, 14, 0.72)' },
    DatePicker: { activeShadow: 'none', hoverBorderColor: vantage.ink2, activeBorderColor: vantage.accent, cellActiveWithRangeBg: vantage.paper3 },
    InputNumber: { activeShadow: 'none', hoverBorderColor: vantage.ink2, activeBorderColor: vantage.accent },
    Skeleton: { gradientFromColor: vantage.paper2, gradientToColor: vantage.paper3 },
    Notification: { colorBgElevated: vantage.paper2 },
  },
};
