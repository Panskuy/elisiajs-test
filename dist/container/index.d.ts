export interface IContainer {
    register(name: string, definition: any, isSingleton?: boolean): void;
    resolve<T = any>(name: string): T;
}
/**
 * Class Container implements the IContainer interface as specified in AGENTS.md.
 * It manages Dependency Injection using a Service Locator pattern.
 */
export declare class Container implements IContainer {
    private registry;
    /**
     * Registers a dependency definition in the container.
     * By default, dependencies are registered as singletons.
     */
    register(name: string, definition: any, isSingleton?: boolean): void;
    /**
     * Resolves a dependency from the container.
     * If the dependency is constructible (a class) or a factory function,
     * it instantiates or executes it, passing the container instance for transitive resolution.
     */
    resolve<T = any>(name: string): T;
}
