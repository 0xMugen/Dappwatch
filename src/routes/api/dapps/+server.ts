// API endpoint for listing dApps with filtering, sorting, and pagination

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getDappSummaries } from '$lib/db/queries';
import type { DappFilters, DappSort, Pagination, Stage } from '$lib/types';

export const GET: RequestHandler = async ({ url }) => {
	try {
		// Parse query parameters
		const categoryParam = url.searchParams.get('category');
		const stageParam = url.searchParams.get('stage');
		const searchParam = url.searchParams.get('q') || url.searchParams.get('search');
		const sortParam = url.searchParams.get('sort');
		const orderParam = url.searchParams.get('order');
		const pageParam = url.searchParams.get('page');
		const limitParam = url.searchParams.get('limit');

		// Build filters
		const filters: DappFilters = {};

		if (categoryParam) {
			filters.category = categoryParam;
		}

		if (stageParam !== null && stageParam !== '') {
			const stage = parseInt(stageParam);
			if ([0, 1, 2].includes(stage)) {
				filters.stage = stage as Stage;
			}
		}

		if (searchParam) {
			filters.search = searchParam;
		}

		// Build sort
		const sort: DappSort = {
			field: (sortParam as any) || 'name',
			order: (orderParam === 'desc' ? 'desc' : 'asc')
		};

		// Build pagination
		const pagination: Pagination = {
			page: Math.max(1, parseInt(pageParam || '1')),
			limit: Math.min(100, Math.max(1, parseInt(limitParam || '50')))
		};

		// Fetch data
		const result = await getDappSummaries(filters, sort, pagination);

		// Return response
		return json(result, {
			headers: {
				'Cache-Control': 'public, max-age=60' // Cache for 1 minute
			}
		});
	} catch (error) {
		console.error('Error fetching dApps:', error);
		return json(
			{
				error: 'Failed to fetch dApps',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
