/**
 * Class Lifecycle manages lifecycle hooks of the Application.
 * As specified in AGENTS.md, Core has no external dependencies.
 */
export class Lifecycle {
    beforeStartHooks = [];
    afterStartHooks = [];
    beforeStopHooks = [];
    /**
     * Registers a hook to run before the application starts
     */
    onBeforeStart(hook) {
        this.beforeStartHooks.push(hook);
    }
    /**
     * Registers a hook to run after the application starts
     */
    onAfterStart(hook) {
        this.afterStartHooks.push(hook);
    }
    /**
     * Registers a hook to run before the application stops
     */
    onBeforeStop(hook) {
        this.beforeStopHooks.push(hook);
    }
    /**
     * Triggers all beforeStart hooks
     */
    async triggerBeforeStart() {
        for (const hook of this.beforeStartHooks) {
            await hook();
        }
    }
    /**
     * Triggers all afterStart hooks
     */
    async triggerAfterStart() {
        for (const hook of this.afterStartHooks) {
            await hook();
        }
    }
    /**
     * Triggers all beforeStop hooks
     */
    async triggerBeforeStop() {
        for (const hook of this.beforeStopHooks) {
            await hook();
        }
    }
}
