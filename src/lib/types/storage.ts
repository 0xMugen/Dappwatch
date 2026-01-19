// Type definitions for data storage

/**
 * Type of data storage
 */
export type StorageType = 'onchain' | 'ipfs' | 'arweave' | 'centralized' | 'hybrid';

/**
 * Data storage method for a dApp
 */
export interface DataStorage {
	id: number;
	dappId: number;
	storageType: StorageType;
	details: string | null;
	isPrimary: boolean;
	createdAt: Date;
}

/**
 * Database row format
 */
export interface DataStorageRow {
	id: number;
	dapp_id: number;
	storage_type: string;
	details: string | null;
	is_primary: boolean;
	created_at: string;
}

/**
 * Convert database row to DataStorage object
 */
export function dataStorageFromRow(row: DataStorageRow): DataStorage {
	return {
		id: row.id,
		dappId: row.dapp_id,
		storageType: row.storage_type as StorageType,
		details: row.details,
		isPrimary: row.is_primary,
		createdAt: new Date(row.created_at)
	};
}
