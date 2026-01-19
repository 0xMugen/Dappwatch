// Type definitions for audits and auditors

/**
 * Auditor (security firm or organization)
 */
export interface Auditor {
	id: number;
	name: string;
	websiteUrl: string | null;
	reputationScore: number | null; // 1-5 scale
	createdAt: Date;
}

/**
 * Database row format for Auditor
 */
export interface AuditorRow {
	id: number;
	name: string;
	website_url: string | null;
	reputation_score: number | null;
	created_at: string;
}

/**
 * Audit record
 */
export interface Audit {
	id: number;
	dappId: number;
	auditorId: number;
	auditDate: Date;
	reportUrl: string | null;
	scope: string | null;
	findingsSummary: string | null;
	createdAt: Date;
	// Populated via join
	auditor?: Auditor;
}

/**
 * Database row format for Audit
 */
export interface AuditRow {
	id: number;
	dapp_id: number;
	auditor_id: number;
	audit_date: string;
	report_url: string | null;
	scope: string | null;
	findings_summary: string | null;
	created_at: string;
}

/**
 * Convert database row to Auditor object
 */
export function auditorFromRow(row: AuditorRow): Auditor {
	return {
		id: row.id,
		name: row.name,
		websiteUrl: row.website_url,
		reputationScore: row.reputation_score,
		createdAt: new Date(row.created_at)
	};
}

/**
 * Convert database row to Audit object
 */
export function auditFromRow(row: AuditRow): Audit {
	return {
		id: row.id,
		dappId: row.dapp_id,
		auditorId: row.auditor_id,
		auditDate: new Date(row.audit_date),
		reportUrl: row.report_url,
		scope: row.scope,
		findingsSummary: row.findings_summary,
		createdAt: new Date(row.created_at)
	};
}
