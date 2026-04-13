import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

describe('Service schema validation', () => {
  const servicesDir = join(root, 'services');
  const serviceDirs = readdirSync(servicesDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  test.each(serviceDirs)('%s service.json has required fields', (serviceId) => {
    const data = JSON.parse(readFileSync(join(servicesDir, serviceId, 'service.json'), 'utf8'));
    expect(data.schemaVersion).toBeDefined();
    expect(data.serviceId).toBe(serviceId);
    expect(data.name).toBeDefined();
    expect(data.description).toBeDefined();
    expect(['simpleLinear', 'taskList']).toContain(data.journeyType);
    expect(data.theme).toBeDefined();
    expect(data.theme.baseTheme).toBeDefined();
    expect(data.version).toBeDefined();
    expect(data.journey).toBeDefined();
  });
});
