import CloudFactory from './cloudFactory.js';
import VM from '../models/vm.js';
import { v4 as uuidv4 } from 'uuid';

export default class OnPremiseFactory extends CloudFactory {
  async createVM(params) {
    const { cpu, ram, disk, network } = params;
    if (!cpu || !ram || !disk || !network) {
      throw new Error('Faltan parámetros requeridos para On-Premise');
    }
    const id = uuidv4();
    return new VM('onpremise', id, params);
  }
}
