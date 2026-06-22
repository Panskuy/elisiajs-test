/**
 * Class Route represents a single route entry.
 * It remains decoupled from middleware implementation.
 */
export class Route {
    method;
    path;
    handler;
    constructor(method, path, handler) {
        this.method = method.toUpperCase();
        this.path = path;
        this.handler = handler;
    }
}
