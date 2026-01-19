<script lang="ts">
	import { debounce } from '$lib/utils';

	interface Props {
		value?: string;
		placeholder?: string;
		onSearch: (value: string) => void;
		debounceMs?: number;
		class?: string;
	}

	let {
		value = $bindable(''),
		placeholder = 'Search...',
		onSearch,
		debounceMs = 300,
		class: className = ''
	}: Props = $props();

	const debouncedSearch = debounce((val: string) => {
		onSearch(val);
	}, debounceMs);

	function handleInput(event: Event) {
		const target = event.target as HTMLInputElement;
		value = target.value;
		debouncedSearch(value);
	}

	function clearSearch() {
		value = '';
		onSearch('');
	}
</script>

<div class="relative {className}">
	<div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
		<svg
			class="w-5 h-5 text-gray-400"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
			></path>
		</svg>
	</div>

	<input
		type="text"
		{value}
		{placeholder}
		oninput={handleInput}
		class="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
	/>

	{#if value}
		<button
			type="button"
			onclick={clearSearch}
			class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
			aria-label="Clear search"
		>
			<svg
				class="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M6 18L18 6M6 6l12 12"
				></path>
			</svg>
		</button>
	{/if}
</div>
