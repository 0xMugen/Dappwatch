<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		content: string;
		class?: string;
	}

	let { content, class: className = '' }: Props = $props();

	let isOpen = $state(false);
	let button = $state<HTMLButtonElement>();
	let tooltip = $state<HTMLDivElement>();

	function toggle() {
		isOpen = !isOpen;
	}

	function close() {
		isOpen = false;
	}

	onMount(() => {
		// Close on click outside
		function handleClickOutside(event: MouseEvent) {
			if (
				button &&
				tooltip &&
				!button.contains(event.target as Node) &&
				!tooltip.contains(event.target as Node)
			) {
				close();
			}
		}

		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	});
</script>

<div class="relative inline-block {className}">
	<button
		bind:this={button}
		type="button"
		onclick={toggle}
		onmouseenter={() => (isOpen = true)}
		onmouseleave={close}
		class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
		aria-label="More information"
	>
		<svg
			class="w-3 h-3"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
			></path>
		</svg>
	</button>

	{#if isOpen}
		<div
			bind:this={tooltip}
			class="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg shadow-lg"
			role="tooltip"
		>
			<div class="prose prose-sm max-w-none">
				{content}
			</div>
			<div
				class="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-white"
			></div>
		</div>
	{/if}
</div>

<style>
	.prose :global(p) {
		margin: 0;
	}
</style>
