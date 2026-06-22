export type Hook = () => void | Promise<void>;
/**
 * Class Lifecycle manages lifecycle hooks of the Application.
 * As specified in AGENTS.md, Core has no external dependencies.
 */
export declare class Lifecycle {
    private beforeStartHooks;
    private afterStartHooks;
    private beforeStopHooks;
    /**
     * Registers a hook to run before the application starts
     */
    onBeforeStart(hook: Hook): void;
    /**
     * Registers a hook to run after the application starts
     */
    onAfterStart(hook: Hook): void;
    /**
     * Registers a hook to run before the application stops
     */
    onBeforeStop(hook: Hook): void;
    /**
     * Triggers all beforeStart hooks
     */
    triggerBeforeStart(): Promise<void>;
    /**
     * Triggers all afterStart hooks
     */
    triggerAfterStart(): Promise<void>;
    /**
     * Triggers all beforeStop hooks
     */
    triggerBeforeStop(): Promise<void>;
}
