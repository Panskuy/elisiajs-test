export type Hook = () => void | Promise<void>;

/**
 * Class Lifecycle manages lifecycle hooks of the Application.
 * As specified in AGENTS.md, Core has no external dependencies.
 */
export class Lifecycle {
  private beforeStartHooks: Hook[] = [];
  private afterStartHooks: Hook[] = [];
  private beforeStopHooks: Hook[] = [];

  /**
   * Registers a hook to run before the application starts
   */
  public onBeforeStart(hook: Hook): void {
    this.beforeStartHooks.push(hook);
  }

  /**
   * Registers a hook to run after the application starts
   */
  public onAfterStart(hook: Hook): void {
    this.afterStartHooks.push(hook);
  }

  /**
   * Registers a hook to run before the application stops
   */
  public onBeforeStop(hook: Hook): void {
    this.beforeStopHooks.push(hook);
  }

  /**
   * Triggers all beforeStart hooks
   */
  public async triggerBeforeStart(): Promise<void> {
    for (const hook of this.beforeStartHooks) {
      await hook();
    }
  }

  /**
   * Triggers all afterStart hooks
   */
  public async triggerAfterStart(): Promise<void> {
    for (const hook of this.afterStartHooks) {
      await hook();
    }
  }

  /**
   * Triggers all beforeStop hooks
   */
  public async triggerBeforeStop(): Promise<void> {
    for (const hook of this.beforeStopHooks) {
      await hook();
    }
  }
}
