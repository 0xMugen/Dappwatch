// Type definitions for dApp entities

import type { Category } from './category.js';
import type { Audit } from './audit.js';
import type { DappFactor } from './factor.js';
import type { GovernanceModel } from './governance.js';
import type { DataStorage } from './storage.js';
import type { Dependency } from './dependency.js';

/**
 * Stage of decentralization
 * - Stage 0: Fully offchain / barely onchain
 * - Stage 1: Onchain with some core dependencies that are offchain (like a server)
 * - Stage 2: Fully decentralized (users can run everything)
 */
export type Stage = 0 | 1 | 2;

/**
 * Contract addresses by chain
 * Example: { ethereum: ["0x..."], polygon: ["0x..."] }
 */
export type ContractAddresses = Record<string, string[]>;

/**
 * Core dApp entity (matches database table)
 */
export interface Dapp {
	id: number;
	slug: string;
	name: string;
	description: string;
	categoryId: number | null;
	stage: Stage;
	stageSummary: string | null;
	websiteUrl: string | null;
	documentationUrl: string | null;
	githubUrl: string | null;
	twitterUrl: string | null;
	logoUrl: string | null;
	contractAddresses: ContractAddresses;
	launchDate: Date | null;
	createdAt: Date;
	updatedAt: Date;
}

/**
 * Database row format (with snake_case fields)
 */
export interface DappRow {
	id: number;
	slug: string;
	name: string;
	description: string;
	category_id: number | null;
	stage: number;
	stage_summary: string | null;
	website_url: string | null;
	documentation_url: string | null;
	github_url: string | null;
	twitter_url: string | null;
	logo_url: string | null;
	contract_addresses: ContractAddresses;
	launch_date: string | null;
	created_at: string;
	updated_at: string;
}

/**
 * Summary view for table display
 * Includes aggregated data from related tables
 */
export interface DappSummary {
	id: number;
	slug: string;
	name: string;
	stage: Stage;
	logoUrl: string | null;
	categoryName: string | null;
	categorySlug: string | null;
	auditCount: number;
	auditors: string[];
	lastAuditDate: Date | null;
	indexerType: string | null;
	indexerOpenSource: boolean | null;
	updatedAt: Date;
}

/**
 * Database row format for summary view
 */
export interface DappSummaryRow {
	id: number;
	slug: string;
	name: string;
	stage: number;
	logo_url: string | null;
	category_name: string | null;
	category_slug: string | null;
	audit_count: string; // PostgreSQL COUNT returns string
	auditors: string[] | null;
	last_audit_date: string | null;
	indexer_type: string | null;
	indexer_open_source: boolean | null;
	updated_at: string;
}

/**
 * Full dApp detail including all related entities
 */
export interface DappDetail extends Dapp {
	category: Category | null;
	audits: Audit[];
	factors: DappFactor[];
	governanceModels: GovernanceModel[];
	dataStorage: DataStorage[];
	dependencies: Dependency[];
}

/**
 * Filters for querying dApps
 */
export interface DappFilters {
	category?: string; // Category slug
	stage?: Stage;
	search?: string; // Search by name or description
}

/**
 * Sort options for dApps
 */
export type DappSortField = 'name' | 'stage' | 'audit_count' | 'updated_at' | 'launch_date';
export type SortOrder = 'asc' | 'desc';

export interface DappSort {
	field: DappSortField;
	order: SortOrder;
}

/**
 * Pagination options
 */
export interface Pagination {
	page: number;
	limit: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
	data: T[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
}

/**
 * Convert database row to Dapp object
 */
export function dappFromRow(row: DappRow): Dapp {
	return {
		id: row.id,
		slug: row.slug,
		name: row.name,
		description: row.description,
		categoryId: row.category_id,
		stage: row.stage as Stage,
		stageSummary: row.stage_summary,
		websiteUrl: row.website_url,
		documentationUrl: row.documentation_url,
		githubUrl: row.github_url,
		twitterUrl: row.twitter_url,
		logoUrl: row.logo_url,
		contractAddresses: row.contract_addresses || {},
		launchDate: row.launch_date ? new Date(row.launch_date) : null,
		createdAt: new Date(row.created_at),
		updatedAt: new Date(row.updated_at)
	};
}

/**
 * Convert database row to DappSummary object
 */
export function dappSummaryFromRow(row: DappSummaryRow): DappSummary {
	return {
		id: row.id,
		slug: row.slug,
		name: row.name,
		stage: row.stage as Stage,
		logoUrl: row.logo_url,
		categoryName: row.category_name,
		categorySlug: row.category_slug,
		auditCount: parseInt(row.audit_count) || 0,
		auditors: row.auditors || [],
		lastAuditDate: row.last_audit_date ? new Date(row.last_audit_date) : null,
		indexerType: row.indexer_type,
		indexerOpenSource: row.indexer_open_source,
		updatedAt: new Date(row.updated_at)
	};
}
