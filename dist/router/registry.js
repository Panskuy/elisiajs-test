import { RouteMatcher } from "./matcher";
/**
 * Class RouteRegistry holds the collection of registered Routes
 * and delegates matching logic to RouteMatcher.
 */
export class RouteRegistry {
    matcher = new RouteMatcher();
    routes = [];
    /**
     * Registers a Route into the registry
     */
    register(route) {
        this.routes.push(route);
        this.matcher.addRoute(route);
    }
    /**
     * Delegates route matching to the internal RouteMatcher
     */
    match(method, path) {
        return this.matcher.match(method, path);
    }
    /**
     * Retrieves all registered routes
     */
    getRoutes() {
        return this.routes;
    }
}
