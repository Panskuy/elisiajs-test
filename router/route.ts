import { Context } from "../context";

export type RouteHandler = (ctx: Context) => any;

/**
 * Class Route represents a single route entry.
 * It remains decoupled from middleware implementation.
 */
export class Route {
  public readonly method: string;
  public readonly path: string;
  public readonly handler: RouteHandler;

  constructor(method: string, path: string, handler: RouteHandler) {
    this.method = method.toUpperCase();
    this.path = path;
    this.handler = handler;
  }
}
