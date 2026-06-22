/**
 * Class Request wraps the native Web API Request
 * and provides easy access to params, query, headers, and body.
 */
export class Request {
    raw;
    method;
    url;
    headers;
    query = {};
    params = {};
    constructor(rawRequest, params = {}) {
        this.raw = rawRequest;
        this.method = rawRequest.method;
        this.url = rawRequest.url;
        this.headers = rawRequest.headers;
        this.params = params;
        // Parse Query Parameters
        try {
            const parsedUrl = new URL(rawRequest.url);
            parsedUrl.searchParams.forEach((value, key) => {
                this.query[key] = value;
            });
        }
        catch (e) {
            console.error("Failed to parse URL query:", e);
        }
    }
    /**
     * Get dynamic route path parameters
     */
    param(key) {
        return this.params[key];
    }
    /**
     * Get query parameter from URL
     */
    queryParam(key) {
        return this.query[key];
    }
    /**
     * Reads and parses request body based on Content-Type header
     */
    async body() {
        const contentType = this.headers.get("content-type") || "";
        try {
            if (contentType.includes("application/json")) {
                return await this.raw.json();
            }
            if (contentType.includes("application/x-www-form-urlencoded") ||
                contentType.includes("multipart/form-data")) {
                const formData = await this.raw.formData();
                const data = {};
                formData.forEach((value, key) => {
                    data[key] = value;
                });
                return data;
            }
            if (contentType.includes("text/")) {
                return (await this.raw.text());
            }
        }
        catch (error) {
            console.error("Error reading request body:", error);
        }
        return null;
    }
}
