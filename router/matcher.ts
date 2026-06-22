import { createRouter, RadixRouter } from "radix3";
import { Route } from "./route";

export interface RouteMatch {
  route: Route;
  params: Record<string, string>;
}

/**
 * Class RouteMatcher uses a highly optimized Radix Tree (radix3) to match routes at O(1) speed.
 */
export class RouteMatcher {
  private routers: Record<string, RadixRouter<Route>> = {};

  /**
   * Adds a Route to the matcher
   */
  public addRoute(route: Route): void {
    const method = route.method.toUpperCase();
    if (!this.routers[method]) {
      this.routers[method] = createRouter<Route>();
    }
    
    // radix3 uses '**' (double-asterisk) for wildcard/catch-all routes, but our test/convention uses '*'
    // Let's normalize '*' to '**' for radix3 compatibility.
    const normalizedPath = route.path.replace(/\*$/, "**");
    this.routers[method].insert(normalizedPath, route);
  }

  /**
   * Matches path and method to a Route and extracts parameters
   */
  public match(method: string, path: string): RouteMatch | null {
    const router = this.routers[method.toUpperCase()];
    if (!router) return null;

    const matched = router.lookup(path);
    if (!matched) return null;

    const { params, ...routeData } = matched as any;
    
    // Normalize '**' or '_' param back to '*' to preserve backward compatibility with the test expectations
    const normalizedParams: Record<string, string> = {};
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (key === "**" || key === "_") {
          normalizedParams["*"] = value as string;
        } else {
          normalizedParams[key] = value as string;
        }
      }
    }

    return {
      route: routeData as Route,
      params: normalizedParams
    };
  }
}
