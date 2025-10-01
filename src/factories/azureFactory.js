import CloudFactory from './cloudFactory.js';
import VM from '../models/vm.js';
import { v4 as uuidv4 } from 'uuid';

export default class AzureFactory extends CloudFactory {
  async createVM(params) {
    const { size, resourceGroup, image, vnet } = params;
    if (!size || !resourceGroup || !image || !vnet) {
      throw new Error('Faltan parámetros requeridos para Azure');
    }
    const id = uuidv4();
    return new VM('azure', id, params);
  }
}
