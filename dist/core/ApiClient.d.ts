import { Message, ApiResult } from '../types';
import { JournyMessagingConfig } from './JournyMessaging';
export declare class ApiClient {
    private config;
    constructor(config: JournyMessagingConfig);
    private getHeaders;
    private buildUrl;
    getUnreadMessages(): Promise<ApiResult<Message[]>>;
    markAsRead(messageIds: string[]): Promise<ApiResult<void>>;
}
//# sourceMappingURL=ApiClient.d.ts.map