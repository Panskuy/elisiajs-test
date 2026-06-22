/**
 * Class Request wraps the native Web API Request
 * and provides easy access to params, query, headers, and body.
 */
export declare class Request {
    readonly raw: globalThis.Request;
    readonly method: string;
    readonly url: string;
    readonly headers: Headers;
    readonly query: Record<string, string>;
    params: Record<string, string>;
    constructor(rawRequest: globalThis.Request, params?: Record<string, string>);
    /**
     * Get dynamic route path parameters
     */
    param(key: string): string | undefined;
    /**
     * Get query parameter from URL
     */
    queryParam(key: string): string | undefined;
    /**
     * Reads and parses request body based on Content-Type header
     */
    body<T = any>(): Promise<T | null>;
}
