// Type definitions for categories

/**
 * dApp category
 */
export interface Category {
	id: number;
	slug: string;
	name: string;
	description: string | null;
	createdAt: Date;
	updatedAt: Date;
}

/**
 * Database row format
 */
export interface CategoryRow {
	id: number;
	slug: string;
	name: string;
	description: string | null;
	created_at: string;
	updated_at: string;
}

/**
 * Convert database row to Category object
 */
export function categoryFromRow(row: CategoryRow): Category {
	return {
		id: row.id,
		slug: row.slug,
		name: row.name,
		description: row.description,
		createdAt: new Date(row.created_at),
		updatedAt: new Date(row.updated_at)
	};
}
