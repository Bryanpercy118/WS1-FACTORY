import fs from 'fs';
import path from 'path';

const logFile = path.resolve('logs.txt');

function writeLog(type, message) {
  const logMsg = `[${new Date().toISOString()}] [${type}] ${message}\n`;
  fs.appendFile(logFile, logMsg, err => {
    if (err) console.error('Error escribiendo log:', err);
  });
}

export function logSuccess(message) {
  console.log(`${message}`);
  writeLog('SUCCESS', message);
}

export function logError(message) {
  console.error(`${message}`);
  writeLog('ERROR', message);
}
