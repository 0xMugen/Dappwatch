// Type definitions for governance models

/**
 * Type of governance model
 */
export type GovernanceType = 'immutable' | 'multisig' | 'dao' | 'admin' | 'timelock';

/**
 * Governance model for a dApp
 */
export interface GovernanceModel {
	id: number;
	dappId: number;
	modelType: GovernanceType;
	details: string | null;
	multisigThreshold: number | null;
	multisigTotal: number | null;
	multisigAddresses: string[] | null;
	timelockDurationHours: number | null;
	createdAt: Date;
	updatedAt: Date;
}

/**
 * Database row format
 */
export interface GovernanceModelRow {
	id: number;
	dapp_id: number;
	model_type: string;
	details: string | null;
	multisig_threshold: number | null;
	multisig_total: number | null;
	multisig_addresses: string[] | null;
	timelock_duration_hours: number | null;
	created_at: string;
	updated_at: string;
}

/**
 * Convert database row to GovernanceModel object
 */
export function governanceModelFromRow(row: GovernanceModelRow): GovernanceModel {
	return {
		id: row.id,
		dappId: row.dapp_id,
		modelType: row.model_type as GovernanceType,
		details: row.details,
		multisigThreshold: row.multisig_threshold,
		multisigTotal: row.multisig_total,
		multisigAddresses: row.multisig_addresses,
		timelockDurationHours: row.timelock_duration_hours,
		createdAt: new Date(row.created_at),
		updatedAt: new Date(row.updated_at)
	};
}
