<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		description?: string;
		icon?: Snippet;
		action?: Snippet;
		class?: string;
	}

	let {
		title,
		description,
		icon,
		action,
		class: className = ''
	}: Props = $props();
</script>

<div class="flex flex-col items-center justify-center py-12 px-4 text-center {className}">
	{#if icon}
		<div class="mb-4 text-gray-400">
			{@render icon()}
		</div>
	{/if}

	<h3 class="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

	{#if description}
		<p class="text-sm text-gray-600 mb-6 max-w-md">
			{description}
		</p>
	{/if}

	{#if action}
		<div class="mt-4">
			{@render action()}
		</div>
	{/if}
</div>
