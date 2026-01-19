// Server-side data loading for dApp detail page

import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getDappDetail } from '$lib/db/queries';

export const load: PageServerLoad = async ({ params }) => {
	const { slug } = params;

	const dapp = await getDappDetail(slug);

	if (!dapp) {
		throw error(404, {
			message: 'dApp not found'
		});
	}

	return {
		dapp
	};
};
