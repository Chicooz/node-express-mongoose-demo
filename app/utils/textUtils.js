// textUtils.js

/**
 * A utility module for text manipulation functions.
 * @module textUtils
 */

/**
 * Trims whitespace from the beginning and end of a string.
 * @param {string | null | undefined} input - The string to trim.
 * @returns {string} The trimmed string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function trimString(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.trim();
}

/**
 * Converts a string to uppercase.
 * @param {string | null | undefined} input - The string to convert.
 * @returns {string} The uppercase string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function toUpperCase(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.toUpperCase();
}

/**
 * Replaces all occurrences of a substring within a string.
 * @param {string | null | undefined} input - The string to search within.
 * @param {string} search - The substring to search for.
 * @param {string} replacement - The substring to replace with.
 * @returns {string} The modified string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 * @throws {TypeError} If the search or replacement parameters are not strings.
 */
export function replaceSubstring(input, search, replacement) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    if (typeof search !== 'string' || typeof replacement !== 'string') {
        throw new TypeError('Search and replacement must be strings.');
    }
    return input.split(search).join(replacement);
}

/**
 * Capitalizes the first letter of a string.
 * @param {string | null | undefined} input - The string to capitalize.
 * @returns {string} The capitalized string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function capitalizeFirstLetter(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.charAt(0).toUpperCase() + input.slice(1);
}

/**
 * Reverses a string.
 * @param {string | null | undefined} input - The string to reverse.
 * @returns {string} The reversed string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function reverseString(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.split('').reverse().join('');
}

/**
 * Checks if a string is a palindrome.
 * @param {string | null | undefined} input - The string to check.
 * @returns {boolean} True if the string is a palindrome, false otherwise.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function isPalindrome(input) {
    if (input === null || input === undefined) {
        return false;
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    const reversed = input.split('').reverse().join('');
    return input === reversed;
}

/**
 * Converts a string to lowercase.
 * @param {string | null | undefined} input - The string to convert.
 * @returns {string} The lowercase string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function toLowerCase(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.toLowerCase();
}

/**
 * Removes extra whitespace from a string, collapsing multiple spaces and trimming ends.
 * @param {string | null | undefined} input - The string to clean up.
 * @returns {string} The cleaned string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function removeExtraSpaces(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.replace(/\s+/g, ' ').trim();
}

/**
 * Capitalizes the first letter of each word in a string.
 * @param {string | null | undefined} input - The string to convert.
 * @returns {string} The title-cased string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function titleCase(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

/**
 * Truncates a string to a specified length and appends an ellipsis if truncated.
 * @param {string | null | undefined} input - The string to truncate.
 * @param {number} maxLength - The maximum length of the result string.
 * @param {string} [ellipsis='...'] - The string to append if truncation occurs.
 * @returns {string} The truncated string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined, or if maxLength is not a number.
 */
export function truncateString(input, maxLength, ellipsis = '...') {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    if (typeof maxLength !== 'number' || maxLength < 0) {
        throw new TypeError('maxLength must be a non-negative number.');
    }
    if (input.length <= maxLength) {
        return input;
    }
    return input.substring(0, maxLength) + ellipsis;
}

/**
 * Generates a URL-friendly slug from a string.
 * @param {string | null | undefined} input - The string to slugify.
 * @returns {string} The generated slug or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function slugify(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input
        .normalize('NFKD')
        .trim()
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Counts the number of words in a string.
 * @param {string | null | undefined} input - The string to analyze.
 * @returns {number} The word count (0 for null, undefined, or empty string).
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function countWords(input) {
    if (input === null || input === undefined) {
        return 0;
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    const trimmed = input.trim();
    if (trimmed === '') {
        return 0;
    }
    return trimmed.split(/\s+/).length;
}

/**
 * Removes all non-alphanumeric characters from a string.
 * @param {string | null | undefined} input - The string to clean.
 * @returns {string} The cleaned string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function removeNonAlphanumeric(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Checks if a string contains only alphabetic characters.
 * @param {string | null | undefined} input - The string to check.
 * @returns {boolean} True if the string contains only alphabetic characters, false otherwise.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function isAlphabetic(input) {
    if (input === null || input === undefined) {
        return false;
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return /^[a-zA-Z]+$/.test(input);
}

/**
 * Checks if a string contains only numeric characters.
 * @param {string | null | undefined} input - The string to check.
 * @returns {boolean} True if the string contains only numeric characters, false otherwise.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function isNumeric(input) {
    if (input === null || input === undefined) {
        return false;
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return /^[0-9]+$/.test(input);
}

/**
 * Extracts all email addresses from a string.
 * @param {string | null | undefined} input - The string to search for email addresses.
 * @returns {string[]} An array of email addresses found in the string.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function extractEmails(input) {
    if (input === null || input === undefined) {
        return [];
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    return input.match(emailRegex) || [];
}

/**
 * Checks if a string is a valid email address.
 * @param {string | null | undefined} input - The string to check.
 * @returns {boolean} True if the string is a valid email address, false otherwise.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function isValidEmail(input) {
    if (input === null || input === undefined) {
        return false;
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(input);
}

/**
 * Converts a camelCase string to kebab-case.
 * @param {string | null | undefined} input - The camelCase string to convert.
 * @returns {string} The kebab-case string or an empty string if input is null or undefined.
 * @throws {TypeError} If the input is not a string, null, or undefined.
 */
export function camelToKebabCase(input) {
    if (input === null || input === undefined) {
        return '';
    }
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string, null, or undefined.');
    }
    return input.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}