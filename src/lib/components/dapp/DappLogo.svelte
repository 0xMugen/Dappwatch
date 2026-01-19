<script lang="ts">
	import { getInitials } from '$lib/utils';

	interface Props {
		name: string;
		logoUrl: string | null;
		size?: 'sm' | 'md' | 'lg';
		class?: string;
	}

	let { name, logoUrl, size = 'md', class: className = '' }: Props = $props();

	let imageError = $state(false);

	const sizes = {
		sm: 'w-8 h-8 text-sm',
		md: 'w-10 h-10 text-base',
		lg: 'w-16 h-16 text-2xl'
	};

	const showFallback = $derived(!logoUrl || imageError);
	const initials = $derived(getInitials(name));

	function handleImageError() {
		imageError = true;
	}
</script>

{#if showFallback}
	<!-- Fallback: initials in colored circle -->
	<div
		class="flex items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 text-white font-bold {sizes[size]} {className}"
		title={name}
	>
		{initials}
	</div>
{:else}
	<!-- Logo image -->
	<img
		src={logoUrl}
		alt="{name} logo"
		class="rounded-lg object-contain {sizes[size]} {className}"
		onerror={handleImageError}
	/>
{/if}
