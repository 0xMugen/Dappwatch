// Type definitions for dependencies

/**
 * Type of dependency
 */
export type DependencyType = 'relayer' | 'oracle' | 'api' | 'indexer' | 'sequencer';

/**
 * External dependency that a dApp relies on
 */
export interface Dependency {
	id: number;
	dappId: number;
	dependencyType: DependencyType;
	name: string;
	isCentralized: boolean;
	isOpenSource: boolean | null;
	description: string | null;
	createdAt: Date;
}

/**
 * Database row format
 */
export interface DependencyRow {
	id: number;
	dapp_id: number;
	dependency_type: string;
	name: string;
	is_centralized: boolean;
	is_open_source: boolean | null;
	description: string | null;
	created_at: string;
}

/**
 * Convert database row to Dependency object
 */
export function dependencyFromRow(row: DependencyRow): Dependency {
	return {
		id: row.id,
		dappId: row.dapp_id,
		dependencyType: row.dependency_type as DependencyType,
		name: row.name,
		isCentralized: row.is_centralized,
		isOpenSource: row.is_open_source,
		description: row.description,
		createdAt: new Date(row.created_at)
	};
}
