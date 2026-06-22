import { Context } from "../context";
export type RouteHandler = (ctx: Context) => any;
/**
 * Class Route represents a single route entry.
 * It remains decoupled from middleware implementation.
 */
export declare class Route {
    readonly method: string;
    readonly path: string;
    readonly handler: RouteHandler;
    constructor(method: string, path: string, handler: RouteHandler);
}
