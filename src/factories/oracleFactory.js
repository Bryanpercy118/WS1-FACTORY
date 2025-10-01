import CloudFactory from './cloudFactory.js';
import VM from '../models/vm.js';
import { v4 as uuidv4 } from 'uuid';

export default class OracleFactory extends CloudFactory {
  async createVM(params) {
    const { shape, compartment, image, subnet } = params;
    if (!shape || !compartment || !image || !subnet) {
      throw new Error('Faltan parámetros requeridos para Oracle');
    }
    const id = uuidv4();
    return new VM('oracle', id, params);
  }
}
