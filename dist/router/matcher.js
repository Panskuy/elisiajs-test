import { createRouter } from "radix3";
/**
 * Class RouteMatcher uses a highly optimized Radix Tree (radix3) to match routes at O(1) speed.
 */
export class RouteMatcher {
    routers = {};
    /**
     * Adds a Route to the matcher
     */
    addRoute(route) {
        const method = route.method.toUpperCase();
        if (!this.routers[method]) {
            this.routers[method] = createRouter();
        }
        // radix3 uses '**' (double-asterisk) for wildcard/catch-all routes, but our test/convention uses '*'
        // Let's normalize '*' to '**' for radix3 compatibility.
        const normalizedPath = route.path.replace(/\*$/, "**");
        this.routers[method].insert(normalizedPath, route);
    }
    /**
     * Matches path and method to a Route and extracts parameters
     */
    match(method, path) {
        const router = this.routers[method.toUpperCase()];
        if (!router)
            return null;
        const matched = router.lookup(path);
        if (!matched)
            return null;
        const { params, ...routeData } = matched;
        // Normalize '**' or '_' param back to '*' to preserve backward compatibility with the test expectations
        const normalizedParams = {};
        if (params) {
            for (const [key, value] of Object.entries(params)) {
                if (key === "**" || key === "_") {
                    normalizedParams["*"] = value;
                }
                else {
                    normalizedParams[key] = value;
                }
            }
        }
        return {
            route: routeData,
            params: normalizedParams
        };
    }
}
