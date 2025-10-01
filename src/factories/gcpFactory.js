import CloudFactory from './cloudFactory.js';
import VM from '../models/vm.js';
import { v4 as uuidv4 } from 'uuid';

export default class GCPFactory extends CloudFactory {
  async createVM(params) {
    const { machineType, zone, disk, project } = params;
    if (!machineType || !zone || !disk || !project) {
      throw new Error('Faltan parámetros requeridos para GCP');
    }
    const id = uuidv4();
    return new VM('gcp', id, params);
  }
}
