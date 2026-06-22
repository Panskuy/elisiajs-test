import { Context } from "../context";
/**
 * Middleware type definition as specified in AGENTS.md
 */
export type Middleware = (ctx: Context, next: () => Promise<void>) => Promise<void>;
/**
 * Composes multiple middlewares into a single executable chain.
 * Follows the Onion model execution flow.
 */
export declare function compose(middlewares: Middleware[]): (ctx: Context, next?: () => Promise<void>) => Promise<void>;
