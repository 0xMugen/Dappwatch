<script lang="ts">
	import Badge from '../ui/Badge.svelte';

	interface Props {
		category: string;
		class?: string;
	}

	let { category, class: className = '' }: Props = $props();

	// Map categories to colors
	const categoryColors: Record<string, 'default' | 'primary' | 'success' | 'warning' | 'info'> = {
		defi: 'primary',
		gaming: 'success',
		nft: 'warning',
		dao: 'info',
		infrastructure: 'default'
	};

	const variant = $derived(categoryColors[category.toLowerCase()] || 'default');
</script>

<Badge {variant} size="sm" class={className}>
	{category}
</Badge>
