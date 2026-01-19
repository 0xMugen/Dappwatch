// Utility functions for sorting data

import type { SortOrder } from '../types/dapp.js';

/**
 * Generic sort comparator function
 */
export function compare<T>(a: T, b: T, order: SortOrder = 'asc'): number {
	if (a === b) return 0;

	let result: number;

	// Handle null/undefined
	if (a == null && b == null) return 0;
	if (a == null) return order === 'asc' ? 1 : -1;
	if (b == null) return order === 'asc' ? -1 : 1;

	// Handle dates
	if (a instanceof Date && b instanceof Date) {
		result = a.getTime() - b.getTime();
	}
	// Handle numbers
	else if (typeof a === 'number' && typeof b === 'number') {
		result = a - b;
	}
	// Handle strings
	else if (typeof a === 'string' && typeof b === 'string') {
		result = a.localeCompare(b, 'en', { sensitivity: 'base' });
	}
	// Handle booleans
	else if (typeof a === 'boolean' && typeof b === 'boolean') {
		result = a === b ? 0 : a ? 1 : -1;
	}
	// Fallback to string comparison
	else {
		result = String(a).localeCompare(String(b), 'en', { sensitivity: 'base' });
	}

	return order === 'asc' ? result : -result;
}

/**
 * Sort an array by a specific key
 */
export function sortBy<T>(
	array: T[],
	key: keyof T,
	order: SortOrder = 'asc'
): T[] {
	return [...array].sort((a, b) => compare(a[key], b[key], order));
}

/**
 * Sort an array by multiple keys
 */
export function sortByMultiple<T>(
	array: T[],
	keys: Array<{ key: keyof T; order?: SortOrder }>
): T[] {
	return [...array].sort((a, b) => {
		for (const { key, order = 'asc' } of keys) {
			const result = compare(a[key], b[key], order);
			if (result !== 0) return result;
		}
		return 0;
	});
}

/**
 * Sort an array by a custom getter function
 */
export function sortByGetter<T, V>(
	array: T[],
	getValue: (item: T) => V,
	order: SortOrder = 'asc'
): T[] {
	return [...array].sort((a, b) => compare(getValue(a), getValue(b), order));
}

/**
 * Toggle sort order
 */
export function toggleSortOrder(currentOrder: SortOrder): SortOrder {
	return currentOrder === 'asc' ? 'desc' : 'asc';
}

/**
 * Case-insensitive string sort
 */
export function sortStringsIgnoreCase(a: string, b: string, order: SortOrder = 'asc'): number {
	return compare(a.toLowerCase(), b.toLowerCase(), order);
}

/**
 * Numeric sort (handles string numbers)
 */
export function sortNumeric(a: string | number, b: string | number, order: SortOrder = 'asc'): number {
	const numA = typeof a === 'number' ? a : parseFloat(a);
	const numB = typeof b === 'number' ? b : parseFloat(b);

	if (isNaN(numA) && isNaN(numB)) return 0;
	if (isNaN(numA)) return order === 'asc' ? 1 : -1;
	if (isNaN(numB)) return order === 'asc' ? -1 : 1;

	return compare(numA, numB, order);
}
