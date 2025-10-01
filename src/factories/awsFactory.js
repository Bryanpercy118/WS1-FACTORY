import CloudFactory from './cloudFactory.js';
import VM from '../models/vm.js';
import { v4 as uuidv4 } from 'uuid';

export default class AWSFactory extends CloudFactory {
  async createVM(params) {
    // Validación básica de parámetros
    const { instanceType, region, vpc, ami } = params;
    if (!instanceType || !region || !vpc || !ami) {
      throw new Error('Faltan parámetros requeridos para AWS');
    }
    // Simulación de creación VM
    const id = uuidv4();
    return new VM('aws', id, params);
  }
}
