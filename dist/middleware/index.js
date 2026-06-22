/**
 * Composes multiple middlewares into a single executable chain.
 * Follows the Onion model execution flow.
 */
export function compose(middlewares) {
    return function (ctx, next) {
        let index = -1;
        function dispatch(i) {
            if (i <= index) {
                return Promise.reject(new Error("next() called multiple times"));
            }
            index = i;
            let fn = middlewares[i];
            if (i === middlewares.length) {
                fn = next;
            }
            if (!fn) {
                return Promise.resolve();
            }
            try {
                return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
            }
            catch (err) {
                return Promise.reject(err);
            }
        }
        return dispatch(0);
    };
}
