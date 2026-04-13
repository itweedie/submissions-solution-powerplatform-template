import { JourneyProvider } from './journeyProvider.js';

export class DataverseProvider extends JourneyProvider {
  async getService(serviceId) {
    throw new Error('DataverseProvider.getService() not implemented');
  }
  async getJourney(serviceId, version) {
    throw new Error('DataverseProvider.getJourney() not implemented');
  }
  async listServices() {
    throw new Error('DataverseProvider.listServices() not implemented');
  }
}
