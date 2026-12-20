import '@ant-design/v5-patch-for-react-19';
import { StyleProvider } from '@ant-design/cssinjs';
import { App as AntdApp, ConfigProvider } from 'antd';
import { useMemo, type ReactNode } from 'react';
import { antdThemeConfig } from '@/config/theme';
import { useTheme } from '@/lib/theme';

/**
 * Wraps any part of the site that uses Ant Design components.
 *
 * - ConfigProvider maps Ant Design's tokens to the colours of the theme showing.
 * - StyleProvider puts Ant Design's CSS in the `antd` cascade layer, below
 *   the site's own components and Tailwind utilities, so the two never fight.
 * - AntdApp provides the notification API through `App.useApp()`.
 */
export function AntdProvider({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const config = useMemo(() => antdThemeConfig(theme), [theme]);
  return (
    <StyleProvider layer>
      <ConfigProvider theme={config}>
        <AntdApp component={false} notification={{ placement: 'bottomRight', duration: 6 }}>
          {children}
        </AntdApp>
      </ConfigProvider>
    </StyleProvider>
  );
}
