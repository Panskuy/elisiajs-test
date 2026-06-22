/**
 * Interface IPlugin defines the structure for framework extensions
 * as specified in AGENTS.md.
 * Plugins extend application functionality without direct core modifications.
 */
export interface IPlugin {
    name: string;
    version?: string;
    install(app: any): void | Promise<void>;
}
