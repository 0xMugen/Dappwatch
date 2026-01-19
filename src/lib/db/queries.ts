// Database query functions for DappWatch

import { queryRows, queryOne } from './connection.js';
import {
	type Dapp,
	type DappRow,
	type DappSummary,
	type DappSummaryRow,
	type DappDetail,
	type DappFilters,
	type DappSort,
	type Pagination,
	type PaginatedResponse,
	dappFromRow,
	dappSummaryFromRow
} from '../types/dapp.js';
import {
	type Category,
	type CategoryRow,
	categoryFromRow
} from '../types/category.js';
import {
	type Audit,
	type AuditRow,
	type Auditor,
	type AuditorRow,
	auditFromRow,
	auditorFromRow
} from '../types/audit.js';
import {
	type Factor,
	type FactorRow,
	type DappFactor,
	type DappFactorRow,
	factorFromRow,
	dappFactorFromRow
} from '../types/factor.js';
import {
	type GovernanceModel,
	type GovernanceModelRow,
	governanceModelFromRow
} from '../types/governance.js';
import {
	type DataStorage,
	type DataStorageRow,
	dataStorageFromRow
} from '../types/storage.js';
import {
	type Dependency,
	type DependencyRow,
	dependencyFromRow
} from '../types/dependency.js';

/**
 * Get all categories
 */
export async function getCategories(): Promise<Category[]> {
	const rows = await queryRows<CategoryRow>(
		'SELECT * FROM categories ORDER BY name'
	);
	return rows.map(categoryFromRow);
}

/**
 * Get category by slug
 */
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
	const row = await queryOne<CategoryRow>('SELECT * FROM categories WHERE slug = $1', [slug]);
	return row ? categoryFromRow(row) : null;
}

/**
 * Get all factors
 */
export async function getFactors(): Promise<Factor[]> {
	const rows = await queryRows<FactorRow>(
		'SELECT * FROM factors ORDER BY category, display_order'
	);
	return rows.map(factorFromRow);
}

/**
 * Get factors by category
 */
export async function getFactorsByCategory(category: string): Promise<Factor[]> {
	const rows = await queryRows<FactorRow>(
		'SELECT * FROM factors WHERE category = $1 ORDER BY display_order',
		[category]
	);
	return rows.map(factorFromRow);
}

/**
 * Get dApp summaries with optional filtering, sorting, and pagination
 */
export async function getDappSummaries(
	filters?: DappFilters,
	sort?: DappSort,
	pagination?: Pagination
): Promise<PaginatedResponse<DappSummary>> {
	// Build WHERE clause
	const conditions: string[] = [];
	const params: any[] = [];
	let paramIndex = 1;

	if (filters?.category) {
		conditions.push(`c.slug = $${paramIndex++}`);
		params.push(filters.category);
	}

	if (filters?.stage !== undefined) {
		conditions.push(`d.stage = $${paramIndex++}`);
		params.push(filters.stage);
	}

	if (filters?.search) {
		conditions.push(`(d.name ILIKE $${paramIndex} OR d.description ILIKE $${paramIndex})`);
		params.push(`%${filters.search}%`);
		paramIndex++;
	}

	const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

	// Build ORDER BY clause
	const sortField = sort?.field || 'name';
	const sortOrder = sort?.order || 'asc';
	const orderByMap: Record<string, string> = {
		name: 'd.name',
		stage: 'd.stage',
		audit_count: 'COUNT(DISTINCT a.id)',
		updated_at: 'd.updated_at',
		launch_date: 'd.launch_date'
	};
	const orderByClause = `ORDER BY ${orderByMap[sortField]} ${sortOrder.toUpperCase()}`;

	// Get total count
	const countQuery = `
		SELECT COUNT(DISTINCT d.id) as total
		FROM dapps d
		LEFT JOIN categories c ON d.category_id = c.id
		LEFT JOIN audits a ON d.id = a.dapp_id
		${whereClause}
	`;
	const countResult = await queryOne<{ total: string }>(countQuery, params);
	const total = parseInt(countResult?.total || '0');

	// Calculate pagination
	const page = pagination?.page || 1;
	const limit = pagination?.limit || 50;
	const offset = (page - 1) * limit;
	const totalPages = Math.ceil(total / limit);

	// Get paginated results
	const query = `
		SELECT
			d.id,
			d.slug,
			d.name,
			d.stage,
			d.logo_url,
			c.name as category_name,
			c.slug as category_slug,
			COUNT(DISTINCT a.id)::text as audit_count,
			ARRAY_AGG(DISTINCT au.name) FILTER (WHERE au.name IS NOT NULL) as auditors,
			MAX(a.audit_date) as last_audit_date,
			(SELECT df.value_string FROM dapp_factors df
			 JOIN factors f ON df.factor_id = f.id
			 WHERE df.dapp_id = d.id AND f.slug = 'indexer-type' LIMIT 1) as indexer_type,
			(SELECT df.value_boolean FROM dapp_factors df
			 JOIN factors f ON df.factor_id = f.id
			 WHERE df.dapp_id = d.id AND f.slug = 'indexer-open-source' LIMIT 1) as indexer_open_source,
			d.updated_at
		FROM dapps d
		LEFT JOIN categories c ON d.category_id = c.id
		LEFT JOIN audits a ON d.id = a.dapp_id
		LEFT JOIN auditors au ON a.auditor_id = au.id
		${whereClause}
		GROUP BY d.id, c.name, c.slug
		${orderByClause}
		LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
	`;

	const rows = await queryRows<DappSummaryRow>(query, [...params, limit, offset]);
	const data = rows.map(dappSummaryFromRow);

	return {
		data,
		total,
		page,
		limit,
		totalPages
	};
}

/**
 * Get dApp by slug
 */
export async function getDappBySlug(slug: string): Promise<Dapp | null> {
	const row = await queryOne<DappRow>('SELECT * FROM dapps WHERE slug = $1', [slug]);
	return row ? dappFromRow(row) : null;
}

/**
 * Get full dApp details including all related entities
 */
export async function getDappDetail(slug: string): Promise<DappDetail | null> {
	// Get base dApp
	const dapp = await getDappBySlug(slug);
	if (!dapp) return null;

	// Get category
	let category: Category | null = null;
	if (dapp.categoryId) {
		const categoryRow = await queryOne<CategoryRow>(
			'SELECT * FROM categories WHERE id = $1',
			[dapp.categoryId]
		);
		if (categoryRow) {
			category = categoryFromRow(categoryRow);
		}
	}

	// Get audits with auditor information
	const auditRows = await queryRows<AuditRow & { auditor_name: string; auditor_website: string }>(
		`
		SELECT a.*, au.name as auditor_name, au.website_url as auditor_website
		FROM audits a
		JOIN auditors au ON a.auditor_id = au.id
		WHERE a.dapp_id = $1
		ORDER BY a.audit_date DESC
	`,
		[dapp.id]
	);
	const audits = auditRows.map((row) => {
		const audit = auditFromRow(row);
		audit.auditor = {
			id: row.auditor_id,
			name: row.auditor_name,
			websiteUrl: row.auditor_website,
			reputationScore: null,
			createdAt: new Date()
		};
		return audit;
	});

	// Get factors with factor definitions
	const factorRows = await queryRows<
		DappFactorRow & {
			factor_category: string;
			factor_slug: string;
			factor_name: string;
			factor_description: string;
			factor_hover_info: string;
			factor_display_order: number;
		}
	>(
		`
		SELECT df.*, f.category as factor_category, f.slug as factor_slug,
		       f.name as factor_name, f.description as factor_description,
		       f.hover_info as factor_hover_info, f.display_order as factor_display_order,
		       f.created_at as factor_created_at
		FROM dapp_factors df
		JOIN factors f ON df.factor_id = f.id
		WHERE df.dapp_id = $1
		ORDER BY f.category, f.display_order
	`,
		[dapp.id]
	);
	const factors = factorRows.map((row) => {
		const dappFactor = dappFactorFromRow(row);
		dappFactor.factor = {
			id: row.factor_id,
			category: row.factor_category as any,
			slug: row.factor_slug,
			name: row.factor_name,
			description: row.factor_description,
			hoverInfo: row.factor_hover_info,
			displayOrder: row.factor_display_order,
			createdAt: new Date(row.factor_created_at)
		};
		return dappFactor;
	});

	// Get governance models
	const governanceRows = await queryRows<GovernanceModelRow>(
		'SELECT * FROM governance_models WHERE dapp_id = $1',
		[dapp.id]
	);
	const governanceModels = governanceRows.map(governanceModelFromRow);

	// Get data storage
	const storageRows = await queryRows<DataStorageRow>(
		'SELECT * FROM data_storage WHERE dapp_id = $1 ORDER BY is_primary DESC',
		[dapp.id]
	);
	const dataStorage = storageRows.map(dataStorageFromRow);

	// Get dependencies
	const dependencyRows = await queryRows<DependencyRow>(
		'SELECT * FROM dependencies WHERE dapp_id = $1',
		[dapp.id]
	);
	const dependencies = dependencyRows.map(dependencyFromRow);

	return {
		...dapp,
		category,
		audits,
		factors,
		governanceModels,
		dataStorage,
		dependencies
	};
}

/**
 * Get aggregate statistics
 */
export async function getStats(): Promise<{
	totalDapps: number;
	stage0Count: number;
	stage1Count: number;
	stage2Count: number;
	totalAudits: number;
	categoryCounts: Record<string, number>;
}> {
	// Get total dApps and stage counts
	const stageStats = await queryRows<{ stage: number; count: string }>(
		'SELECT stage, COUNT(*)::text as count FROM dapps GROUP BY stage'
	);

	let totalDapps = 0;
	let stage0Count = 0;
	let stage1Count = 0;
	let stage2Count = 0;

	stageStats.forEach((row) => {
		const count = parseInt(row.count);
		totalDapps += count;
		if (row.stage === 0) stage0Count = count;
		if (row.stage === 1) stage1Count = count;
		if (row.stage === 2) stage2Count = count;
	});

	// Get total audits
	const auditResult = await queryOne<{ count: string }>('SELECT COUNT(*)::text as count FROM audits');
	const totalAudits = parseInt(auditResult?.count || '0');

	// Get category counts
	const categoryCounts: Record<string, number> = {};
	const categoryStats = await queryRows<{ category_slug: string; count: string }>(
		`
		SELECT c.slug as category_slug, COUNT(d.id)::text as count
		FROM categories c
		LEFT JOIN dapps d ON c.id = d.category_id
		GROUP BY c.slug
	`
	);
	categoryStats.forEach((row) => {
		categoryCounts[row.category_slug] = parseInt(row.count);
	});

	return {
		totalDapps,
		stage0Count,
		stage1Count,
		stage2Count,
		totalAudits,
		categoryCounts
	};
}

/**
 * Search dApps by name
 */
export async function searchDapps(query: string, limit: number = 10): Promise<DappSummary[]> {
	const rows = await queryRows<DappSummaryRow>(
		`
		SELECT
			d.id,
			d.slug,
			d.name,
			d.stage,
			d.logo_url,
			c.name as category_name,
			c.slug as category_slug,
			COUNT(DISTINCT a.id)::text as audit_count,
			ARRAY_AGG(DISTINCT au.name) FILTER (WHERE au.name IS NOT NULL) as auditors,
			MAX(a.audit_date) as last_audit_date,
			NULL as indexer_type,
			NULL as indexer_open_source,
			d.updated_at
		FROM dapps d
		LEFT JOIN categories c ON d.category_id = c.id
		LEFT JOIN audits a ON d.id = a.dapp_id
		LEFT JOIN auditors au ON a.auditor_id = au.id
		WHERE d.name ILIKE $1
		GROUP BY d.id, c.name, c.slug
		ORDER BY d.name
		LIMIT $2
	`,
		[`%${query}%`, limit]
	);

	return rows.map(dappSummaryFromRow);
}
