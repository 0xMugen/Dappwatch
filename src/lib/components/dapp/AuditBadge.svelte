<script lang="ts">
	import { pluralize } from '$lib/utils';

	interface Props {
		count: number;
		auditors?: string[];
		class?: string;
	}

	let { count, auditors = [], class: className = '' }: Props = $props();

	const title = $derived(
		auditors.length > 0
			? `Audited by: ${auditors.join(', ')}`
			: pluralize(count, 'audit')
	);
</script>

<div class="inline-flex items-center gap-1.5 {className}" {title}>
	<!-- Shield icon -->
	<svg
		class="w-4 h-4 {count > 0 ? 'text-primary-600' : 'text-gray-400'}"
		fill="none"
		stroke="currentColor"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			stroke-linecap="round"
			stroke-linejoin="round"
			stroke-width="2"
			d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
		></path>
	</svg>
	<span class="text-sm font-medium {count > 0 ? 'text-gray-700' : 'text-gray-500'}">
		{count}
	</span>
</div>
