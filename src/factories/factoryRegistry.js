import AWSFactory from './awsFactory.js';
import AzureFactory from './azureFactory.js';
import GCPFactory from './gcpFactory.js';
import OnPremiseFactory from './onPremiseFactory.js';
import OracleFactory from './oracleFactory.js';

const factories = {
  aws: new AWSFactory(),
  azure: new AzureFactory(),
  gcp: new GCPFactory(),
  onpremise: new OnPremiseFactory(),
  oracle: new OracleFactory(),
  // Para añadir más proveedores, importar y registrar aquí
};

export function getFactory(provider) {
  return factories[provider];
}
