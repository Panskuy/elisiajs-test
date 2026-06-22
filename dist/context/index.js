/**
 * Class Context acts as the bridge between Request and Response.
 * It is designed to be lightweight and immutable.
 */
export class Context {
    req;
    res;
    state;
    constructor(req, res, state = {}) {
        this.req = req;
        this.res = res;
        this.state = state;
    }
}
