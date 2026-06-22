import { RouteHandler } from "../router/route";
import { Middleware } from "../middleware";
import { IPlugin } from "../plugins";
/**
 * Class Application acts as the core orchestrator of the web server,
 * managing request pipelines, lifecycles, route registration, and plugins.
 */
export declare class Application {
    private registry;
    private globalMiddlewares;
    private lifecycle;
    private server;
    /**
     * Registers a global middleware
     */
    use(middleware: Middleware): this;
    /**
     * Installs an external plugin to extend application behavior
     */
    usePlugin(plugin: IPlugin): this;
    /**
     * Registers a GET route
     */
    get(path: string, handler: RouteHandler, ...middlewares: Middleware[]): this;
    /**
     * Registers a POST route
     */
    post(path: string, handler: RouteHandler, ...middlewares: Middleware[]): this;
    /**
     * Registers a PUT route
     */
    put(path: string, handler: RouteHandler, ...middlewares: Middleware[]): this;
    /**
     * Registers a DELETE route
     */
    delete(path: string, handler: RouteHandler, ...middlewares: Middleware[]): this;
    /**
     * Registers a PATCH route
     */
    patch(path: string, handler: RouteHandler, ...middlewares: Middleware[]): this;
    /**
     * Registers a group of routes under a common prefix,
     * merging prefix paths and prepending group-level middlewares
     */
    group(prefix: string, callback: (app: Application) => void): this;
    /**
     * Registers a lifecycle hook to run before the application starts
     */
    onBeforeStart(hook: () => void | Promise<void>): void;
    /**
     * Registers a lifecycle hook to run after the application starts
     */
    onAfterStart(hook: () => void | Promise<void>): void;
    /**
     * Registers a lifecycle hook to run before the application stops
     */
    onBeforeStop(hook: () => void | Promise<void>): void;
    private registerRoute;
    /**
     * Starts the Bun HTTP server on the specified port
     */
    listen(port: number | string, callback?: () => void): Promise<void>;
    /**
     * Stops the active Bun HTTP server
     */
    stop(): Promise<void>;
}
