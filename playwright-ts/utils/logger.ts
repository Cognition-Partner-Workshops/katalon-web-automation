/**
 * Logging utility for test execution.
 * Provides structured logging with timestamps for test steps and debugging.
 */
import winston from 'winston';
import path from 'path';

const logDir = path.resolve(__dirname, '..', 'reports', 'logs');

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    }),
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: 'HH:mm:ss.SSS' }),
        winston.format.printf(({ timestamp, level, message }) => {
          return `[${timestamp}] ${level}: ${message}`;
        }),
      ),
    }),
    new winston.transports.File({
      filename: path.join(logDir, 'test-execution.log'),
      maxsize: 5_242_880, // 5MB
      maxFiles: 3,
    }),
  ],
});

/**
 * Log a test step boundary for readability.
 */
export function logStep(stepName: string): void {
  logger.info(`--- STEP: ${stepName} ---`);
}

/**
 * Log test case start.
 */
export function logTestStart(testName: string): void {
  logger.info(`========== TEST START: ${testName} ==========`);
}

/**
 * Log test case end.
 */
export function logTestEnd(testName: string, status: 'passed' | 'failed' | 'skipped'): void {
  logger.info(`========== TEST END: ${testName} [${status.toUpperCase()}] ==========`);
}
