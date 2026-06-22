import { describe, expect, it } from "vitest";
import { Route } from "../../router/route";
import { RouteRegistry } from "../../router/registry";

describe("Router Module", () => {
  it("should register and match static routes", () => {
    const registry = new RouteRegistry();
    const mockHandler = () => "ok";
    const route = new Route("GET", "/api/v1/status", mockHandler);
    
    registry.register(route);
    const match = registry.match("GET", "/api/v1/status");

    expect(match).not.toBeNull();
    expect(match?.route.method).toBe("GET");
    expect(match?.route.path).toBe("/api/v1/status");
    expect(match?.route.handler()).toBe("ok");
  });

  it("should parse dynamic path parameters", () => {
    const registry = new RouteRegistry();
    const route = new Route("GET", "/users/:id/profile", () => "profile");

    registry.register(route);
    const match = registry.match("GET", "/users/123/profile");

    expect(match).not.toBeNull();
    expect(match?.route.path).toBe("/users/:id/profile");
    expect(match?.params).toEqual({ id: "123" });
  });

  it("should match wildcard routes and parse remaining path", () => {
    const registry = new RouteRegistry();
    const route = new Route("GET", "/static/*", () => "static");

    registry.register(route);
    const match = registry.match("GET", "/static/images/avatar.png");

    expect(match).not.toBeNull();
    expect(match?.route.path).toBe("/static/*");
    expect(match?.params).toEqual({ "*": "images/avatar.png" });
  });

  it("should return null if route not found or method mismatched", () => {
    const registry = new RouteRegistry();
    const route = new Route("GET", "/api/data", () => "data");

    registry.register(route);

    expect(registry.match("GET", "/api/unknown")).toBeNull();
    expect(registry.match("POST", "/api/data")).toBeNull();
  });
});
