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