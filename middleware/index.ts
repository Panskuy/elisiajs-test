import { Context } from "../context";

/**
 * Middleware type definition as specified in AGENTS.md
 */
export type Middleware = (
  ctx: Context,
  next: () => Promise<void>
) => Promise<void>;

/**
 * Composes multiple middlewares into a single executable chain.
 * Follows the Onion model execution flow.
 */
export function compose(middlewares: Middleware[]): (ctx: Context, next?: () => Promise<void>) => Promise<void> {
  return function (ctx: Context, next?: () => Promise<void>): Promise<void> {
    let index = -1;

    function dispatch(i: number): Promise<void> {
      if (i <= index) {
        return Promise.reject(new Error("next() called multiple times"));
      }
      index = i;

      let fn = middlewares[i];
      if (i === middlewares.length) {
        fn = next as any;
      }

      if (!fn) {
        return Promise.resolve();
      }

      try {
        return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return dispatch(0);
  };
}
