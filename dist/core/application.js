import { Lifecycle } from "./lifecycle";
import { RouteRegistry } from "../router/registry";
import { Route } from "../router/route";
import { Request } from "../request";
import { Response } from "../response";
import { Context } from "../context";
import { compose } from "../middleware";
/**
 * Class Application acts as the core orchestrator of the web server,
 * managing request pipelines, lifecycles, route registration, and plugins.
 */
export class Application {
    registry = new RouteRegistry();
    globalMiddlewares = [];
    lifecycle = new Lifecycle();
    server = null;
    /**
     * Registers a global middleware
     */
    use(middleware) {
        this.globalMiddlewares.push(middleware);
        return this;
    }
    /**
     * Installs an external plugin to extend application behavior
     */
    usePlugin(plugin) {
        plugin.install(this);
        return this;
    }
    /**
     * Registers a GET route
     */
    get(path, handler, ...middlewares) {
        this.registerRoute("GET", path, handler, middlewares);
        return this;
    }
    /**
     * Registers a POST route
     */
    post(path, handler, ...middlewares) {
        this.registerRoute("POST", path, handler, middlewares);
        return this;
    }
    /**
     * Registers a PUT route
     */
    put(path, handler, ...middlewares) {
        this.registerRoute("PUT", path, handler, middlewares);
        return this;
    }
    /**
     * Registers a DELETE route
     */
    delete(path, handler, ...middlewares) {
        this.registerRoute("DELETE", path, handler, middlewares);
        return this;
    }
    /**
     * Registers a PATCH route
     */
    patch(path, handler, ...middlewares) {
        this.registerRoute("PATCH", path, handler, middlewares);
        return this;
    }
    /**
     * Registers a group of routes under a common prefix,
     * merging prefix paths and prepending group-level middlewares
     */
    group(prefix, callback) {
        const groupApp = new Application();
        callback(groupApp);
        for (const route of groupApp.registry.getRoutes()) {
            const fullPath = (prefix + route.path).replace(/\/+/g, "/");
            const groupMiddlewares = groupApp.globalMiddlewares;
            const originalHandler = route.handler;
            const wrappedHandler = async (ctx) => {
                const composed = compose(groupMiddlewares);
                let handlerResult;
                await composed(ctx, async () => {
                    handlerResult = await originalHandler(ctx);
                });
                return handlerResult;
            };
            const newRoute = new Route(route.method, fullPath, wrappedHandler);
            this.registry.register(newRoute);
        }
        return this;
    }
    /**
     * Registers a lifecycle hook to run before the application starts
     */
    onBeforeStart(hook) {
        this.lifecycle.onBeforeStart(hook);
    }
    /**
     * Registers a lifecycle hook to run after the application starts
     */
    onAfterStart(hook) {
        this.lifecycle.onAfterStart(hook);
    }
    /**
     * Registers a lifecycle hook to run before the application stops
     */
    onBeforeStop(hook) {
        this.lifecycle.onBeforeStop(hook);
    }
    registerRoute(method, path, handler, middlewares) {
        // Composes route-level middlewares and the final handler into a single RouteHandler
        // This ensures RouteMatcher/RouteRegistry have no awareness of middleware implementations
        const compiledHandler = async (ctx) => {
            const composed = compose(middlewares);
            let handlerResult;
            await composed(ctx, async () => {
                handlerResult = await handler(ctx);
            });
            return handlerResult;
        };
        const route = new Route(method, path, compiledHandler);
        this.registry.register(route);
    }
    /**
     * Starts the Bun HTTP server on the specified port
     */
    async listen(port, callback) {
        await this.lifecycle.triggerBeforeStart();
        const registry = this.registry;
        const globalMiddlewares = this.globalMiddlewares;
        this.server = Bun.serve({
            port: Number(port),
            async fetch(req) {
                const url = new URL(req.url);
                const method = req.method;
                // 1. Resolve route matching and parameters
                const match = registry.match(method, url.pathname);
                // 2. Instantiate isolated Request and Response wrappers
                const customReq = new Request(req, match ? match.params : {});
                const customRes = new Response();
                const ctx = new Context(customReq, customRes);
                // 3. Compose and execute global middleware pipeline -> final matched route handler
                const composedGlobal = compose(globalMiddlewares);
                try {
                    let finalResponse = null;
                    await composedGlobal(ctx, async () => {
                        if (match) {
                            const result = await match.route.handler(ctx);
                            if (result instanceof globalThis.Response) {
                                finalResponse = result;
                            }
                            else if (result !== undefined) {
                                if (typeof result === "object" && result !== null) {
                                    finalResponse = ctx.res.json(result);
                                }
                                else if (typeof result === "string") {
                                    finalResponse = ctx.res.text(result);
                                }
                                else {
                                    finalResponse = new globalThis.Response(String(result));
                                }
                            }
                        }
                        else {
                            // 404 Route Not Found
                            finalResponse = ctx.res.status(404).json({
                                error: "Not Found",
                                message: `Cannot ${method} ${url.pathname}`,
                            });
                        }
                    });
                    // Periksa apakah middleware melakukan short-circuit dan menghasilkan response
                    const middlewareResponse = ctx.res.getGeneratedResponse();
                    if (middlewareResponse) {
                        return middlewareResponse;
                    }
                    if (finalResponse) {
                        return finalResponse;
                    }
                    // Default response for void-returning middleware chains
                    return new globalThis.Response("", { status: 204 });
                }
                catch (err) {
                    console.error("❌ Application Request Execution Error:", err);
                    return ctx.res.status(500).json({
                        error: "Internal Server Error",
                        message: err.message,
                    });
                }
            },
        });
        if (callback) {
            callback();
        }
        await this.lifecycle.triggerAfterStart();
    }
    /**
     * Stops the active Bun HTTP server
     */
    async stop() {
        await this.lifecycle.triggerBeforeStop();
        if (this.server) {
            this.server.stop();
            this.server = null;
            console.log("🛑 Application server stopped.");
        }
    }
}
