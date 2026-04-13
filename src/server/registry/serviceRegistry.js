import { LocalJsonProvider } from '../providers/localJsonProvider.js';

class ServiceRegistry {
  constructor() {
    this._provider = new LocalJsonProvider();
    this._services = new Map();
  }

  async load() {
    const services = await this._provider.listServices();
    for (const svc of services) {
      this._services.set(svc.serviceId, svc);
    }
  }

  getService(id) {
    return this._services.get(id) || null;
  }

  listServices() {
    return [...this._services.values()];
  }

  async getJourney(serviceId) {
    return this._provider.getJourney(serviceId);
  }

  registerService(config) {
    if (!config.serviceId) throw new Error('serviceId is required');
    this._services.set(config.serviceId, config);
  }
}

export const serviceRegistry = new ServiceRegistry();
