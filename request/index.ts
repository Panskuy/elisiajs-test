/**
 * Class Request wraps the native Web API Request
 * and provides easy access to params, query, headers, and body.
 */
export class Request {
  public readonly raw: globalThis.Request;
  public readonly method: string;
  public readonly url: string;
  public readonly headers: Headers;
  public readonly query: Record<string, string> = {};
  public params: Record<string, string> = {};

  constructor(rawRequest: globalThis.Request, params: Record<string, string> = {}) {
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
    } catch (e) {
      console.error("Failed to parse URL query:", e);
    }
  }

  /**
   * Get dynamic route path parameters
   */
  public param(key: string): string | undefined {
    return this.params[key];
  }

  /**
   * Get query parameter from URL
   */
  public queryParam(key: string): string | undefined {
    return this.query[key];
  }

  /**
   * Reads and parses request body based on Content-Type header
   */
  public async body<T = any>(): Promise<T | null> {
    const contentType = this.headers.get("content-type") || "";

    try {
      if (contentType.includes("application/json")) {
        return await this.raw.json();
      }

      if (
        contentType.includes("application/x-www-form-urlencoded") ||
        contentType.includes("multipart/form-data")
      ) {
        const formData = await this.raw.formData();
        const data: Record<string, any> = {};
        formData.forEach((value, key) => {
          data[key] = value;
        });
        return data as T;
      }

      if (contentType.includes("text/")) {
        return (await this.raw.text()) as any;
      }
    } catch (error) {
      console.error("Error reading request body:", error);
    }

    return null;
  }
}
