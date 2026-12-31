import * as React from 'react';
import { WidgetSettings } from '../types';
export interface ConfigInfo {
    entityType: string;
    userId?: string;
    accountId?: string;
}
export interface SettingsPanelProps {
    isOpen: boolean;
    onClose: () => void;
    settings: WidgetSettings;
    onSettingsChange: (settings: WidgetSettings) => void;
    configInfo?: ConfigInfo;
}
export declare const SettingsPanel: React.FC<SettingsPanelProps>;
//# sourceMappingURL=SettingsPanel.d.ts.map