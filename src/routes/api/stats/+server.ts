// API endpoint for getting aggregate statistics

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getStats } from '$lib/db/queries';

export const GET: RequestHandler = async () => {
	try {
		const stats = await getStats();

		return json(stats, {
			headers: {
				'Cache-Control': 'public, max-age=300' // Cache for 5 minutes
			}
		});
	} catch (error) {
		console.error('Error fetching stats:', error);
		return json(
			{
				error: 'Failed to fetch stats',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
