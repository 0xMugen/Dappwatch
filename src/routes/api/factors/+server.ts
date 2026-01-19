// API endpoint for getting all factors

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getFactors } from '$lib/db/queries';

export const GET: RequestHandler = async () => {
	try {
		const factors = await getFactors();

		return json(factors, {
			headers: {
				'Cache-Control': 'public, max-age=3600' // Cache for 1 hour
			}
		});
	} catch (error) {
		console.error('Error fetching factors:', error);
		return json(
			{
				error: 'Failed to fetch factors',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
