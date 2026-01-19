// Utility functions for formatting values

/**
 * Shorten an Ethereum address to format: 0x1234...5678
 */
export function formatAddress(address: string, startChars: number = 6, endChars: number = 4): string {
	if (!address || address.length < startChars + endChars) {
		return address;
	}

	return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Format a date to a readable string
 */
export function formatDate(date: Date | string | null, format: 'short' | 'long' = 'short'): string {
	if (!date) return 'N/A';

	const d = typeof date === 'string' ? new Date(date) : date;

	if (format === 'long') {
		return d.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

	return d.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric'
	});
}

/**
 * Format a relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(date: Date | string): string {
	const d = typeof date === 'string' ? new Date(date) : date;
	const now = new Date();
	const diffInMs = now.getTime() - d.getTime();
	const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

	if (diffInDays === 0) return 'Today';
	if (diffInDays === 1) return 'Yesterday';
	if (diffInDays < 7) return `${diffInDays} days ago`;
	if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
	if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
	return `${Math.floor(diffInDays / 365)} years ago`;
}

/**
 * Pluralize a word based on count
 */
export function pluralize(count: number, singular: string, plural?: string): string {
	if (count === 1) {
		return `${count} ${singular}`;
	}
	return `${count} ${plural || singular + 's'}`;
}

/**
 * Format a number with commas
 */
export function formatNumber(num: number): string {
	return num.toLocaleString('en-US');
}

/**
 * Format a percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
	return `${value.toFixed(decimals)}%`;
}

/**
 * Truncate text to a maximum length
 */
export function truncateText(text: string, maxLength: number, suffix: string = '...'): string {
	if (text.length <= maxLength) return text;
	return text.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Convert snake_case to Title Case
 */
export function snakeToTitle(str: string): string {
	return str
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(' ');
}

/**
 * Convert kebab-case to Title Case
 */
export function kebabToTitle(str: string): string {
	return str
		.split('-')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(' ');
}

/**
 * Get initials from a name (for avatar fallbacks)
 */
export function getInitials(name: string, maxChars: number = 2): string {
	const words = name.trim().split(/\s+/);
	if (words.length === 1) {
		return words[0].slice(0, maxChars).toUpperCase();
	}
	return words
		.slice(0, maxChars)
		.map((word) => word[0])
		.join('')
		.toUpperCase();
}
