import { config } from './config.js';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levels: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

function shouldLog(level: LogLevel): boolean {
  return levels[level] >= levels[config.logLevel];
}

export const logger = {
  debug: (msg: string) => shouldLog('debug') && console.log(`[DEBUG] ${msg}`),
  info: (msg: string) => shouldLog('info') && console.log(`[INFO] ${msg}`),
  warn: (msg: string) => shouldLog('warn') && console.warn(`[WARN] ${msg}`),
  error: (msg: string) => shouldLog('error') && console.error(`[ERROR] ${msg}`),
};
