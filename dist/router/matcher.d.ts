import { Route } from "./route";
export interface RouteMatch {
    route: Route;
    params: Record<string, string>;
}
/**
 * Class RouteMatcher uses a highly optimized Radix Tree (radix3) to match routes at O(1) speed.
 */
export declare class RouteMatcher {
    private routers;
    /**
     * Adds a Route to the matcher
     */
    addRoute(route: Route): void;
    /**
     * Matches path and method to a Route and extracts parameters
     */
    match(method: string, path: string): RouteMatch | null;
}
