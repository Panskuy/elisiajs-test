/**
 * Class Response is responsible for accumulating response status/headers
 * and generating native Web API Response outputs like json, text, and html.
 */
export class Response {
    statusCode = 200;
    responseHeaders = new Headers();
    generatedResponse = null;
    /**
     * Sets the HTTP status code
     */
    status(code) {
        this.statusCode = code;
        return this;
    }
    /**
     * Sets a response header
     */
    header(key, value) {
        this.responseHeaders.set(key, value);
        return this;
    }
    /**
     * Generates a JSON response
     */
    json(data) {
        this.responseHeaders.set("Content-Type", "application/json");
        const res = new globalThis.Response(JSON.stringify(data), {
            status: this.statusCode,
            headers: this.responseHeaders,
        });
        this.generatedResponse = res;
        return res;
    }
    /**
     * Generates a plain text response
     */
    text(body) {
        if (!this.responseHeaders.has("Content-Type")) {
            this.responseHeaders.set("Content-Type", "text/plain; charset=utf-8");
        }
        const res = new globalThis.Response(body, {
            status: this.statusCode,
            headers: this.responseHeaders,
        });
        this.generatedResponse = res;
        return res;
    }
    /**
     * Generates an HTML response
     */
    html(body) {
        this.responseHeaders.set("Content-Type", "text/html; charset=utf-8");
        const res = new globalThis.Response(body, {
            status: this.statusCode,
            headers: this.responseHeaders,
        });
        this.generatedResponse = res;
        return res;
    }
    /**
     * Gets current response headers
     */
    getHeaders() {
        return this.responseHeaders;
    }
    /**
     * Gets current status code
     */
    getStatus() {
        return this.statusCode;
    }
    /**
     * Gets the generated native Response object, if any
     */
    getGeneratedResponse() {
        return this.generatedResponse;
    }
}
