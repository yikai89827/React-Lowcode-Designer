import { Plugin, PluginContext, PluginAPI } from './types';

export class PluginRegistry implements PluginAPI {
  private plugins: Map<string, Plugin> = new Map();
  private context: PluginContext;

  constructor(context: PluginContext) {
    this.context = context;
  }

  use(plugin: Plugin): void {
    if (this.plugins.has(plugin.name)) {
      console.warn(`Plugin "${plugin.name}" is already registered`);
      return;
    }

    try {
      plugin.install(this.context);
      this.plugins.set(plugin.name, plugin);
      console.log(`Plugin "${plugin.name}" v${plugin.version} installed`);
    } catch (error) {
      console.error(`Failed to install plugin "${plugin.name}":`, error);
      throw error;
    }
  }

  unuse(name: string): void {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      console.warn(`Plugin "${name}" is not registered`);
      return;
    }

    try {
      if (plugin.uninstall) {
        plugin.uninstall(this.context);
      }
      this.plugins.delete(name);
      console.log(`Plugin "${name}" uninstalled`);
    } catch (error) {
      console.error(`Failed to uninstall plugin "${name}":`, error);
    }
  }

  has(name: string): boolean {
    return this.plugins.has(name);
  }

  get(name: string): Plugin | undefined {
    return this.plugins.get(name);
  }

  list(): Plugin[] {
    return Array.from(this.plugins.values());
  }

  clear(): void {
    this.plugins.forEach(plugin => {
      if (plugin.uninstall) {
        try {
          plugin.uninstall(this.context);
        } catch (error) {
          console.error(`Error uninstalling plugin "${plugin.name}":`, error);
        }
      }
    });
    this.plugins.clear();
  }
}
