import { getFactory } from '../factories/factoryRegistry.js';
import VM from '../models/vm.js';
import { logSuccess, logError } from '../services/logger.js';

export const provisionVM = async (req, res) => {
  const { provider, params } = req.body;
  try {
    const factory = getFactory(provider);
    if (!factory) {
      const msg = `Proveedor no soportado: ${provider}`;
      logError(msg);
      return res.status(400).json({ status: 'error', message: msg });
    }
    const vm = await factory.createVM(params);
    logSuccess(`VM aprovisionada: ${vm.id} (${provider})`);
    return res.status(201).json({ status: 'success', vmId: vm.id, provider });
  } catch (err) {
    logError(`Error aprovisionando VM: ${err.message}`);
    return res.status(500).json({ status: 'error', message: err.message });
  }
};
