/**
 * Class Response is responsible for accumulating response status/headers
 * and generating native Web API Response outputs like json, text, and html.
 */
export class Response {
  private statusCode = 200;
  private responseHeaders = new Headers();
  private generatedResponse: globalThis.Response | null = null;

  /**
   * Sets the HTTP status code
   */
  public status(code: number): this {
    this.statusCode = code;
    return this;
  }

  /**
   * Sets a response header
   */
  public header(key: string, value: string): this {
    this.responseHeaders.set(key, value);
    return this;
  }

  /**
   * Generates a JSON response
   */
  public json(data: any): globalThis.Response {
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
  public text(body: string): globalThis.Response {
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
  public html(body: string): globalThis.Response {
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
  public getHeaders(): Headers {
    return this.responseHeaders;
  }

  /**
   * Gets current status code
   */
  public getStatus(): number {
    return this.statusCode;
  }

  /**
   * Gets the generated native Response object, if any
   */
  public getGeneratedResponse(): globalThis.Response | null {
    return this.generatedResponse;
  }
}
