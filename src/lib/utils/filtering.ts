// Utility functions for filtering data

/**
 * Check if a string matches a search query (case-insensitive)
 */
export function matchesSearch(text: string | null | undefined, query: string): boolean {
	if (!text || !query) return true;
	return text.toLowerCase().includes(query.toLowerCase());
}

/**
 * Check if any of the provided fields match the search query
 */
export function matchesSearchInFields<T>(
	item: T,
	query: string,
	fields: Array<keyof T>
): boolean {
	if (!query) return true;

	const lowerQuery = query.toLowerCase();

	return fields.some((field) => {
		const value = item[field];
		if (value == null) return false;

		if (typeof value === 'string') {
			return value.toLowerCase().includes(lowerQuery);
		}

		if (Array.isArray(value)) {
			return value.some((v) => String(v).toLowerCase().includes(lowerQuery));
		}

		return String(value).toLowerCase().includes(lowerQuery);
	});
}

/**
 * Filter an array by multiple conditions
 */
export function filterByConditions<T>(
	array: T[],
	conditions: Array<(item: T) => boolean>
): T[] {
	return array.filter((item) => conditions.every((condition) => condition(item)));
}

/**
 * Create a filter predicate for exact value match
 */
export function createExactMatchFilter<T>(
	key: keyof T,
	value: any
): (item: T) => boolean {
	return (item: T) => item[key] === value;
}

/**
 * Create a filter predicate for range values
 */
export function createRangeFilter<T>(
	key: keyof T,
	min?: number,
	max?: number
): (item: T) => boolean {
	return (item: T) => {
		const value = item[key];
		if (typeof value !== 'number') return true;

		if (min !== undefined && value < min) return false;
		if (max !== undefined && value > max) return false;

		return true;
	};
}

/**
 * Create a filter predicate for array inclusion
 */
export function createIncludesFilter<T>(
	key: keyof T,
	searchValue: any
): (item: T) => boolean {
	return (item: T) => {
		const value = item[key];

		if (Array.isArray(value)) {
			return value.includes(searchValue);
		}

		return value === searchValue;
	};
}

/**
 * Debounce a function call
 */
export function debounce<T extends (...args: any[]) => any>(
	func: T,
	wait: number
): (...args: Parameters<T>) => void {
	let timeout: ReturnType<typeof setTimeout> | null = null;

	return function(...args: Parameters<T>) {
		if (timeout) clearTimeout(timeout);

		timeout = setTimeout(() => {
			func(...args);
		}, wait);
	};
}

/**
 * Remove empty/null/undefined values from an object
 */
export function removeEmptyValues<T extends Record<string, any>>(obj: T): Partial<T> {
	const result: Partial<T> = {};

	for (const key in obj) {
		const value = obj[key];
		if (value !== null && value !== undefined && value !== '') {
			result[key] = value;
		}
	}

	return result;
}

/**
 * Group an array by a key
 */
export function groupBy<T>(
	array: T[],
	key: keyof T | ((item: T) => string)
): Record<string, T[]> {
	return array.reduce((groups, item) => {
		const groupKey = typeof key === 'function' ? key(item) : String(item[key]);

		if (!groups[groupKey]) {
			groups[groupKey] = [];
		}

		groups[groupKey].push(item);

		return groups;
	}, {} as Record<string, T[]>);
}

/**
 * Get unique values from an array
 */
export function unique<T>(array: T[]): T[] {
	return [...new Set(array)];
}

/**
 * Get unique values by a specific key
 */
export function uniqueBy<T>(array: T[], key: keyof T): T[] {
	const seen = new Set();
	return array.filter((item) => {
		const value = item[key];
		if (seen.has(value)) {
			return false;
		}
		seen.add(value);
		return true;
	});
}
