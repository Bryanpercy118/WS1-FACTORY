// Clase base Factory Method
export default class CloudFactory {
  // Método abstracto
  async createVM(params) {
    throw new Error('Método createVM() debe ser implementado por la subclase');
  }
}
