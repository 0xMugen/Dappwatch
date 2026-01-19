// API endpoint for getting all categories

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getCategories } from '$lib/db/queries';

export const GET: RequestHandler = async () => {
	try {
		const categories = await getCategories();

		return json(categories, {
			headers: {
				'Cache-Control': 'public, max-age=3600' // Cache for 1 hour
			}
		});
	} catch (error) {
		console.error('Error fetching categories:', error);
		return json(
			{
				error: 'Failed to fetch categories',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
