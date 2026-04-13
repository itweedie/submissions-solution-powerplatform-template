import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { JourneyProvider } from './journeyProvider.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const servicesDir = join(__dirname, '../../../services');

export class LocalJsonProvider extends JourneyProvider {
  constructor() {
    super();
    this._cache = new Map();
  }

  _load(serviceId) {
    if (this._cache.has(serviceId)) return this._cache.get(serviceId);
    if (!/^[a-z0-9-]+$/.test(serviceId)) throw new Error(`Invalid serviceId: ${serviceId}`);
    const filePath = join(servicesDir, serviceId, 'service.json');
    const data = JSON.parse(readFileSync(filePath, 'utf8'));
    this._cache.set(serviceId, data);
    return data;
  }

  async getService(serviceId) {
    const data = this._load(serviceId);
    return { serviceId: data.serviceId, name: data.name, description: data.description, journeyType: data.journeyType, theme: data.theme, version: data.version };
  }

  async getJourney(serviceId) {
    const data = this._load(serviceId);
    return data.journey;
  }

  async listServices() {
    const dirs = readdirSync(servicesDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
    return Promise.all(dirs.map(id => this.getService(id)));
  }
}
