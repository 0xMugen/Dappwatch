<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
		size?: 'sm' | 'md';
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'default',
		size = 'md',
		class: className = '',
		children
	}: Props = $props();

	const baseStyles =
		'inline-flex items-center font-medium rounded-full border';

	const variants = {
		default: 'bg-gray-100 text-gray-800 border-gray-200',
		primary: 'bg-primary-100 text-primary-800 border-primary-200',
		success: 'bg-green-100 text-green-800 border-green-200',
		warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
		error: 'bg-red-100 text-red-800 border-red-200',
		info: 'bg-blue-100 text-blue-800 border-blue-200'
	};

	const sizes = {
		sm: 'h-5 px-2 text-xs',
		md: 'h-6 px-3 text-sm'
	};

	let classes = $derived(`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`);
</script>

<span class={classes}>
	{@render children()}
</span>
