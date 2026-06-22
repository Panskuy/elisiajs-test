import { Route } from "./route";
export interface RouteMatch {
    route: Route;
    params: Record<string, string>;
}
/**
 * Class RouteMatcher uses a Radix Tree to perform fast route matching.
 * It has zero knowledge of middleware.
 */
export declare class RouteMatcher {
    private root;
    /**
     * Adds a Route to the matcher
     */
    addRoute(route: Route): void;
    /**
     * Matches path and method to a Route and extracts parameters
     */
    match(method: string, path: string): RouteMatch | null;
    private searchNode;
    private splitPath;
}
