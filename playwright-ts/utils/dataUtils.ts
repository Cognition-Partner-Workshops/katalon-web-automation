/**
 * Test data utility functions.
 * Handles reading CSV, JSON, and inline test data.
 * Replaces Katalon findTestData() and DataFileEntity usage.
 */
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

/**
 * Read a CSV file and return parsed rows.
 * Replaces: Katalon findTestData('CSV File Test Data').getValue(col, row)
 */
export function readCsvData(filePath: string): Record<string, string>[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Record<string, string>[];
}

/**
 * Read a JSON file and return parsed data.
 */
export function readJsonData<T>(filePath: string): T {
  const content = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(content) as T;
}

/**
 * Get the absolute path to a test data file.
 */
export function getTestDataPath(relativePath: string): string {
  return path.resolve(__dirname, '..', 'test-data', relativePath);
}

/**
 * Internal test data (migrated from Katalon Internal Test Data.dat).
 * Contains login test scenarios for demoaut.katalon.com.
 */
export interface LoginTestData {
  username: string;
  password: string;
  typeOfInput: string;
  expectedResult: string;
}

export const internalLoginTestData: LoginTestData[] = [
  {
    username: '',
    password: '',
    typeOfInput: 'Blank',
    expectedResult: 'Login failed! Please ensure the username and password are valid.',
  },
  {
    username: 'Test User',
    password: '1234567890',
    typeOfInput: 'Invalid',
    expectedResult: 'Login failed! Please ensure the username and password are valid.',
  },
  {
    username: 'John Doe',
    password: 'ThisIsNotAPassword',
    typeOfInput: 'Valid',
    expectedResult: 'Make Appointment',
  },
];
