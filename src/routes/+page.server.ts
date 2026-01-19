// Server-side data loading for main dApps table page

import type { PageServerLoad } from './$types';
import { getDappSummaries, getCategories, getStats } from '$lib/db/queries';
import type { DappFilters, DappSort, Pagination, Stage } from '$lib/types';

export const load: PageServerLoad = async ({ url }) => {
	// Parse query parameters for filters
	const categoryParam = url.searchParams.get('category');
	const stageParam = url.searchParams.get('stage');
	const searchParam = url.searchParams.get('q');
	const sortParam = url.searchParams.get('sort');
	const orderParam = url.searchParams.get('order');
	const pageParam = url.searchParams.get('page');

	// Build filters
	const filters: DappFilters = {};
	if (categoryParam) filters.category = categoryParam;
	if (stageParam !== null && stageParam !== '') {
		const stage = parseInt(stageParam);
		if ([0, 1, 2].includes(stage)) {
			filters.stage = stage as Stage;
		}
	}
	if (searchParam) filters.search = searchParam;

	// Build sort
	const sort: DappSort = {
		field: (sortParam as any) || 'name',
		order: (orderParam === 'desc' ? 'desc' : 'asc')
	};

	// Build pagination
	const pagination: Pagination = {
		page: Math.max(1, parseInt(pageParam || '1')),
		limit: 50
	};

	// Fetch data in parallel
	const [dappsResult, categories, stats] = await Promise.all([
		getDappSummaries(filters, sort, pagination),
		getCategories(),
		getStats()
	]);

	return {
		dapps: dappsResult.data,
		total: dappsResult.total,
		page: dappsResult.page,
		totalPages: dappsResult.totalPages,
		categories,
		stats,
		filters
	};
};
