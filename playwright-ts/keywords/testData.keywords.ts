/**
 * Test data generation keyword helpers.
 * Migrated from: Keywords/randomData/TestDataGenerator.groovy
 *
 * Replaces the lorem-2.1.jar + Apache Commons RandomStringUtils dependencies
 * with pure TypeScript implementations.
 */

const ALPHA_LOWER = 'abcdefghijklmnopqrstuvwxyz';
const ALPHA_UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ALPHA_ALL = ALPHA_LOWER + ALPHA_UPPER;
const DIGITS = '0123456789';

function randomChar(chars: string): string {
  return chars.charAt(Math.floor(Math.random() * chars.length));
}

function randomString(length: number, chars: string): string {
  return Array.from({ length }, () => randomChar(chars)).join('');
}

// Simple word lists for random data generation (replacing lorem-2.1.jar)
const FIRST_NAMES_FEMALE = [
  'Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Mia', 'Charlotte',
  'Amelia', 'Harper', 'Evelyn', 'Abigail', 'Emily', 'Elizabeth', 'Luna',
];
const FIRST_NAMES_MALE = [
  'Liam', 'Noah', 'Oliver', 'Elijah', 'James', 'William', 'Benjamin',
  'Lucas', 'Henry', 'Alexander', 'Mason', 'Michael', 'Ethan', 'Daniel',
];
const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson',
];
const CITIES = [
  'NewYork', 'LosAngeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
  'SanAntonio', 'SanDiego', 'Dallas', 'Austin', 'Mumbai', 'Delhi', 'Bangalore',
];
const WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing',
  'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore',
  'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam',
];

function randomFromArray<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate random paragraphs of lorem ipsum text.
 * Replaces: TestDataGenerator.getRandomParagraphs(int a, int b)
 */
export function getRandomParagraphs(minParagraphs: number, maxParagraphs: number): string {
  const count = Math.floor(Math.random() * (maxParagraphs - minParagraphs + 1)) + minParagraphs;
  const paragraphs: string[] = [];

  for (let i = 0; i < count; i++) {
    const sentenceCount = Math.floor(Math.random() * 4) + 3;
    const sentences: string[] = [];
    for (let s = 0; s < sentenceCount; s++) {
      const wordCount = Math.floor(Math.random() * 8) + 5;
      const words = Array.from({ length: wordCount }, () => randomFromArray(WORDS));
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
      sentences.push(words.join(' ') + '.');
    }
    paragraphs.push(sentences.join(' '));
  }

  return paragraphs.join('\n\n');
}

/**
 * Generate a random name (alpha-only).
 * Replaces: TestDataGenerator.getRandomName(int a, int b)
 */
export function getRandomName(): string {
  return randomFromArray(FIRST_NAMES_MALE.concat(FIRST_NAMES_FEMALE)) + randomFromArray(LAST_NAMES);
}

/**
 * Generate a random female name.
 * Replaces: TestDataGenerator.getRandomFemaleName()
 */
export function getRandomFemaleName(): string {
  return randomFromArray(FIRST_NAMES_FEMALE) + randomFromArray(LAST_NAMES);
}

/**
 * Generate a random male name.
 * Replaces: TestDataGenerator.getRandomMaleName()
 */
export function getRandomMaleName(): string {
  return randomFromArray(FIRST_NAMES_MALE) + randomFromArray(LAST_NAMES);
}

/**
 * Generate a random first name.
 * Replaces: TestDataGenerator.getRandomFirstName()
 */
export function getRandomFirstName(): string {
  return randomFromArray(FIRST_NAMES_MALE.concat(FIRST_NAMES_FEMALE));
}

/**
 * Generate a random last name.
 * Replaces: TestDataGenerator.getRandomLastName()
 */
export function getRandomLastName(): string {
  return randomFromArray(LAST_NAMES);
}

/**
 * Generate a random city name (alpha-only).
 * Replaces: TestDataGenerator.getRandomCity()
 */
export function getRandomCity(): string {
  return randomFromArray(CITIES);
}

/**
 * Generate a random heading of specified word count.
 * Replaces: TestDataGenerator.getRandomHeading(int numberOfWords)
 */
export function getRandomHeading(numberOfWords: number): string {
  return Array.from({ length: numberOfWords }, () => randomFromArray(WORDS))
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Generate a random heading with word count in a range.
 * Replaces: TestDataGenerator.getRandomHeading_two(int from, int to)
 */
export function getRandomHeadingRange(from: number, to: number): string {
  const count = Math.floor(Math.random() * (to - from + 1)) + from;
  return getRandomHeading(count);
}

/**
 * Generate a random email address.
 * Replaces: TestDataGenerator.getRandomEmail()
 */
export function getRandomEmail(): string {
  const user = randomString(8, ALPHA_LOWER) + randomString(3, DIGITS);
  return `${user}@example.com`;
}

/**
 * Generate a random number string of specified length.
 * Replaces: TestDataGenerator.set_RandomNumber(long len)
 */
export function getRandomNumber(length: number): string {
  if (length > 18) throw new Error('Too many digits (max 18)');
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  const num = Math.floor(Math.random() * (max - min + 1)) + min;
  return num.toString();
}

/**
 * Generate a random alphanumeric string (UUID-based).
 * Replaces: TestDataGenerator.set_RandomNumberWithText(int length)
 */
export function getRandomAlphanumeric(length: number): string {
  return randomString(length, ALPHA_ALL + DIGITS);
}

/**
 * Generate a random Indian phone number (10 digits, starts with 9).
 * Replaces: TestDataGenerator.getRandomPhoneNumberINDIA()
 */
export function getRandomIndianPhone(): string {
  return '9' + randomString(9, DIGITS);
}

/**
 * Generate a random mailinator email address.
 * Replaces: TestDataGenerator.getRandom_Mailiantor_Email()
 */
export function getRandomMailinatorEmail(): string {
  const user = randomString(12, ALPHA_LOWER);
  return `${user}@mailinator.com`;
}
