export class JourneyProvider {
  async getService(serviceId) {
    throw new Error('JourneyProvider.getService() must be implemented');
  }
  async getJourney(serviceId, version) {
    throw new Error('JourneyProvider.getJourney() must be implemented');
  }
  async listServices() {
    throw new Error('JourneyProvider.listServices() must be implemented');
  }
}
