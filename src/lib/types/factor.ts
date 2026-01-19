// Type definitions for decentralization factors

/**
 * Factor category
 */
export type FactorCategory = 'core' | 'governance' | 'data' | 'operational';

/**
 * Type of value stored for a factor
 */
export type FactorValueType = 'boolean' | 'string' | 'number' | 'json';

/**
 * Factor definition
 */
export interface Factor {
	id: number;
	category: FactorCategory;
	slug: string;
	name: string;
	description: string;
	hoverInfo: string;
	displayOrder: number;
	createdAt: Date;
}

/**
 * Database row format for Factor
 */
export interface FactorRow {
	id: number;
	category: string;
	slug: string;
	name: string;
	description: string;
	hover_info: string;
	display_order: number;
	created_at: string;
}

/**
 * Factor value for a specific dApp
 */
export interface DappFactor {
	id: number;
	dappId: number;
	factorId: number;
	valueType: FactorValueType;
	valueBoolean: boolean | null;
	valueString: string | null;
	valueNumber: number | null;
	valueJson: any | null;
	notes: string | null;
	lastVerifiedAt: Date | null;
	createdAt: Date;
	updatedAt: Date;
	// Populated via join
	factor?: Factor;
}

/**
 * Database row format for DappFactor
 */
export interface DappFactorRow {
	id: number;
	dapp_id: number;
	factor_id: number;
	value_type: string;
	value_boolean: boolean | null;
	value_string: string | null;
	value_number: string | null; // Numeric type comes as string from PostgreSQL
	value_json: any | null;
	notes: string | null;
	last_verified_at: string | null;
	created_at: string;
	updated_at: string;
}

/**
 * Get the actual value from a DappFactor based on its type
 */
export function getFactorValue(factor: DappFactor): boolean | string | number | any | null {
	switch (factor.valueType) {
		case 'boolean':
			return factor.valueBoolean;
		case 'string':
			return factor.valueString;
		case 'number':
			return factor.valueNumber;
		case 'json':
			return factor.valueJson;
		default:
			return null;
	}
}

/**
 * Convert database row to Factor object
 */
export function factorFromRow(row: FactorRow): Factor {
	return {
		id: row.id,
		category: row.category as FactorCategory,
		slug: row.slug,
		name: row.name,
		description: row.description,
		hoverInfo: row.hover_info,
		displayOrder: row.display_order,
		createdAt: new Date(row.created_at)
	};
}

/**
 * Convert database row to DappFactor object
 */
export function dappFactorFromRow(row: DappFactorRow): DappFactor {
	return {
		id: row.id,
		dappId: row.dapp_id,
		factorId: row.factor_id,
		valueType: row.value_type as FactorValueType,
		valueBoolean: row.value_boolean,
		valueString: row.value_string,
		valueNumber: row.value_number ? parseFloat(row.value_number) : null,
		valueJson: row.value_json,
		notes: row.notes,
		lastVerifiedAt: row.last_verified_at ? new Date(row.last_verified_at) : null,
		createdAt: new Date(row.created_at),
		updatedAt: new Date(row.updated_at)
	};
}
