/**
 * Class Response is responsible for accumulating response status/headers
 * and generating native Web API Response outputs like json, text, and html.
 */
export declare class Response {
    private statusCode;
    private responseHeaders;
    private generatedResponse;
    /**
     * Sets the HTTP status code
     */
    status(code: number): this;
    /**
     * Sets a response header
     */
    header(key: string, value: string): this;
    /**
     * Generates a JSON response
     */
    json(data: any): globalThis.Response;
    /**
     * Generates a plain text response
     */
    text(body: string): globalThis.Response;
    /**
     * Generates an HTML response
     */
    html(body: string): globalThis.Response;
    /**
     * Gets current response headers
     */
    getHeaders(): Headers;
    /**
     * Gets current status code
     */
    getStatus(): number;
    /**
     * Gets the generated native Response object, if any
     */
    getGeneratedResponse(): globalThis.Response | null;
}
