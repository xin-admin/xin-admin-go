import { createInertiaApp } from '@inertiajs/react';
import { configureEcho } from '@laravel/echo-react';
import { App as AntdApp, ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import type { ReactNode } from 'react';
import { initializeTheme, useAppearance } from '@/hooks/use-appearance';
import { useFlashToast } from '@/hooks/use-flash-toast';
import AdminAuthLayout from '@/layouts/admin-auth-layout';
import AdminLayout from '@/layouts/admin-layout';
import AppAuthLayout from '@/layouts/app-auth-layout';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';

if (import.meta.env.VITE_REVERB_APP_KEY) {
    configureEcho({
        broadcaster: 'reverb',
        namespace: false,
    });
} else {
    configureEcho({
        broadcaster: 'null',
    });
}

const appName = import.meta.env.VITE_APP_NAME || 'XinAdmin';

function FlashToastListener() {
    useFlashToast();

    return null;
}

function AntdProvider({ children }: { children: ReactNode }) {
    const { resolvedAppearance } = useAppearance();

    return (
        <ConfigProvider
            locale={zhCN}
            theme={{
                algorithm: resolvedAppearance === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
            }}
        >
            <AntdApp>
                <FlashToastListener />
                {children}
            </AntdApp>
        </ConfigProvider>
    );
}

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome' || name === 'Error':
                return null;
            case name.startsWith('app/auth/'):
                return AppAuthLayout;
            case name.startsWith('admin/auth/'):
                return AdminAuthLayout;
            case name.startsWith('app/settings/'):
                return [AppLayout, SettingsLayout];
            case name.startsWith('admin/'):
                return AdminLayout;
            case name.startsWith('app/'):
                return AppLayout;
            default:
                return null;
        }
    },
    strictMode: true,
    withApp(app) {
        return <AntdProvider>{app}</AntdProvider>;
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
