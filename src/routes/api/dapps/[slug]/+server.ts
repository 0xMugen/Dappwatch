// API endpoint for getting a single dApp by slug

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getDappDetail } from '$lib/db/queries';

export const GET: RequestHandler = async ({ params }) => {
	try {
		const { slug } = params;

		if (!slug) {
			return json(
				{ error: 'Slug parameter is required' },
				{ status: 400 }
			);
		}

		const dapp = await getDappDetail(slug);

		if (!dapp) {
			return json(
				{ error: 'dApp not found', slug },
				{ status: 404 }
			);
		}

		return json(dapp, {
			headers: {
				'Cache-Control': 'public, max-age=300' // Cache for 5 minutes
			}
		});
	} catch (error) {
		console.error(`Error fetching dApp with slug ${params.slug}:`, error);
		return json(
			{
				error: 'Failed to fetch dApp',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
