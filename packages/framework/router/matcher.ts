import { Route } from "./route";

export interface RouteMatch {
  route: Route;
  params: Record<string, string>;
}

class MatcherNode {
  part: string = "";
  children: Map<string, MatcherNode> = new Map();
  paramChild: MatcherNode | null = null;
  paramName: string = "";
  wildcardChild: MatcherNode | null = null;
  routes: Map<string, Route> = new Map();
}

/**
 * Class RouteMatcher uses a Radix Tree to perform fast route matching.
 * It has zero knowledge of middleware.
 */
export class RouteMatcher {
  private root = new MatcherNode();

  /**
   * Adds a Route to the matcher
   */
  public addRoute(route: Route): void {
    const parts = this.splitPath(route.path);
    let currentNode = this.root;

    for (const part of parts) {
      if (part.startsWith(":")) {
        if (!currentNode.paramChild) {
          currentNode.paramChild = new MatcherNode();
          currentNode.paramName = part.slice(1);
        }
        currentNode = currentNode.paramChild;
      } else if (part === "*") {
        if (!currentNode.wildcardChild) {
          currentNode.wildcardChild = new MatcherNode();
        }
        currentNode = currentNode.wildcardChild;
        break;
      } else {
        let child = currentNode.children.get(part);
        if (!child) {
          child = new MatcherNode();
          child.part = part;
          currentNode.children.set(part, child);
        }
        currentNode = child;
      }
    }

    currentNode.routes.set(route.method, route);
  }

  /**
   * Matches path and method to a Route and extracts parameters
   */
  public match(method: string, path: string): RouteMatch | null {
    const parts = this.splitPath(path);
    const params: Record<string, string> = {};
    const route = this.searchNode(this.root, parts, 0, method.toUpperCase(), params);

    if (!route) return null;

    return { route, params };
  }

  private searchNode(
    node: MatcherNode,
    parts: string[],
    index: number,
    method: string,
    params: Record<string, string>
  ): Route | null {
    if (index === parts.length) {
      const route = node.routes.get(method);
      if (route) return route;

      if (node.wildcardChild) {
        const route = node.wildcardChild.routes.get(method);
        if (route) return route;
      }
      return null;
    }

    const part = parts[index];

    // 1. Try static children
    const staticChild = node.children.get(part);
    if (staticChild) {
      const result = this.searchNode(staticChild, parts, index + 1, method, params);
      if (result) return result;
    }

    // 2. Try parameter child
    if (node.paramChild) {
      const result = this.searchNode(node.paramChild, parts, index + 1, method, params);
      if (result) {
        params[node.paramName] = part;
        return result;
      }
    }

    // 3. Try wildcard child
    if (node.wildcardChild) {
      const route = node.wildcardChild.routes.get(method);
      if (route) {
        params["*"] = parts.slice(index).join("/");
        return route;
      }
    }

    return null;
  }

  private splitPath(path: string): string[] {
    return path.split("/").filter((part) => part.length > 0);
  }
}
