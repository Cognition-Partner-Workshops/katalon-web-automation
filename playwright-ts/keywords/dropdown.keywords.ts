/**
 * Dropdown verification keyword helpers.
 * Migrated from:
 *   Keywords/reusableComponents/VerifyDrodownValues_AlphabeticalOrder.groovy
 *   Keywords/reusableComponents/VerifyExpectedAndActualOptionsInDropdown.groovy
 */
import { type Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * Verify all options in a dropdown are in alphabetical order.
 *
 * Replaces: VerifyDrodownValues_AlphabeticalOrder.verifyOptionsInDropdownInAphabeticalOrder(TestObject)
 */
export async function verifyDropdownAlphabeticalOrder(selectLocator: Locator): Promise<void> {
  const options = selectLocator.locator('option');
  const count = await options.count();

  const actualOptions: string[] = [];
  for (let i = 0; i < count; i++) {
    const text = await options.nth(i).textContent();
    actualOptions.push(text ?? '');
  }

  const sortedOptions = [...actualOptions].sort((a, b) => a.localeCompare(b));

  logger.info(`Dropdown options count: ${actualOptions.length}`);
  expect(actualOptions).toEqual(sortedOptions);
  logger.info('Dropdown values are in alphabetical order');
}

/**
 * Verify that dropdown options exactly match an expected list.
 *
 * Replaces: VerifyExpectedAndActualOptionsInDropdown.VerifyExpectedAndActual(TestObject, List<String>)
 */
export async function verifyDropdownOptions(
  selectLocator: Locator,
  expectedOptions: string[],
): Promise<void> {
  const options = selectLocator.locator('option');
  const count = await options.count();

  const actualOptions: string[] = [];
  for (let i = 0; i < count; i++) {
    const text = await options.nth(i).textContent();
    actualOptions.push(text ?? '');
  }

  expect(actualOptions).toEqual(expectedOptions);
  logger.info('Dropdown options match expected values');
}
