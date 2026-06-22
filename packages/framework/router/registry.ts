import { Route } from "./route";
import { RouteMatcher, RouteMatch } from "./matcher";

/**
 * Class RouteRegistry holds the collection of registered Routes
 * and delegates matching logic to RouteMatcher.
 */
export class RouteRegistry {
  private matcher = new RouteMatcher();
  private routes: Route[] = [];

  /**
   * Registers a Route into the registry
   */
  public register(route: Route): void {
    this.routes.push(route);
    this.matcher.addRoute(route);
  }

  /**
   * Delegates route matching to the internal RouteMatcher
   */
  public match(method: string, path: string): RouteMatch | null {
    return this.matcher.match(method, path);
  }

  /**
   * Retrieves all registered routes
   */
  public getRoutes(): Route[] {
    return this.routes;
  }
}
