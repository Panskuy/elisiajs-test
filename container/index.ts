export interface IContainer {
  register(name: string, definition: any, isSingleton?: boolean): void;
  resolve<T = any>(name: string): T;
}

interface Registration {
  definition: any;
  isSingleton: boolean;
  instance?: any;
}

/**
 * Class Container implements the IContainer interface as specified in AGENTS.md.
 * It manages Dependency Injection using a Service Locator pattern.
 */
export class Container implements IContainer {
  private registry = new Map<string, Registration>();

  /**
   * Registers a dependency definition in the container.
   * By default, dependencies are registered as singletons.
   */
  public register(name: string, definition: any, isSingleton = true): void {
    this.registry.set(name, { definition, isSingleton });
  }

  /**
   * Resolves a dependency from the container.
   * If the dependency is constructible (a class) or a factory function,
   * it instantiates or executes it, passing the container instance for transitive resolution.
   */
  public resolve<T = any>(name: string): T {
    const registration = this.registry.get(name);
    if (!registration) {
      throw new Error(`Dependency '${name}' not registered in the container.`);
    }

    const { definition, isSingleton, instance } = registration;

    // Return cached instance if singleton and already instantiated
    if (isSingleton && instance !== undefined) {
      return instance;
    }

    let resolvedValue: any;

    const isClass =
      typeof definition === "function" &&
      /^\s*class\s+/.test(definition.toString());

    if (isClass) {
      // Instantiate class, passing the container to its constructor for DI resolution
      resolvedValue = new definition(this);
    } else if (typeof definition === "function") {
      // Execute factory function, passing the container
      resolvedValue = definition(this);
    } else {
      // Static value
      resolvedValue = definition;
    }

    if (isSingleton) {
      registration.instance = resolvedValue;
    }

    return resolvedValue as T;
  }
}
