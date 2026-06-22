import { describe, expect, it } from "vitest";
import { Application } from "../../core/application";
import { Container } from "../../container";
import { Context } from "../../context";
import type { Middleware } from "../../middleware";

describe("Application & Core Module", () => {
  it("should trigger lifecycle hooks in correct order", async () => {
    const app = new Application();
    const order: string[] = [];

    app.onBeforeStart(() => {
      order.push("beforeStart");
    });

    app.onAfterStart(() => {
      order.push("afterStart");
    });

    app.onBeforeStop(() => {
      order.push("beforeStop");
    });

    // Simulate lifecycle events
    // (We mock this because Bun.serve listener blocks, or we can just boot it and stop it)
    await app.listen(3015);
    order.push("running");
    await app.stop();

    expect(order).toEqual(["beforeStart", "afterStart", "running", "beforeStop"]);
  });

  it("should execute global middleware pipeline (Onion model)", async () => {
    const app = new Application();
    const tracker: number[] = [];

    const mw1: Middleware = async (ctx, next) => {
      tracker.push(1);
      await next();
      tracker.push(4);
    };

    const mw2: Middleware = async (ctx, next) => {
      tracker.push(2);
      await next();
      tracker.push(3);
    };

    app.use(mw1);
    app.use(mw2);

    app.get("/test", () => {
      tracker.push(9);
      return "done";
    });

    await app.listen(3016);
    
    // Perform simulated fetch trigger
    const res = await fetch("http://localhost:3016/test");
    const text = await res.text();

    await app.stop();

    expect(text).toBe("done");
    expect(tracker).toEqual([1, 2, 9, 3, 4]);
  });

  it("should resolve dependencies correctly inside IoC Container", () => {
    const container = new Container();

    class Engine {
      public start() {
        return "vroom";
      }
    }

    class Car {
      public engine: Engine;
      constructor(c: Container) {
        this.engine = c.resolve<Engine>("engine");
      }
    }

    container.register("engine", Engine);
    container.register("car", Car);

    const car = container.resolve<Car>("car");
    expect(car.engine.start()).toBe("vroom");
  });
});
