import { Route } from "./route";
import { RouteMatch } from "./matcher";
/**
 * Class RouteRegistry holds the collection of registered Routes
 * and delegates matching logic to RouteMatcher.
 */
export declare class RouteRegistry {
    private matcher;
    private routes;
    /**
     * Registers a Route into the registry
     */
    register(route: Route): void;
    /**
     * Delegates route matching to the internal RouteMatcher
     */
    match(method: string, path: string): RouteMatch | null;
    /**
     * Retrieves all registered routes
     */
    getRoutes(): Route[];
}
