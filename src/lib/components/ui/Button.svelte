<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
		size?: 'sm' | 'md' | 'lg';
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		onclick?: () => void;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		type = 'button',
		disabled = false,
		onclick,
		class: className = '',
		children
	}: Props = $props();

	const baseStyles =
		'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

	const variants = {
		primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800',
		secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400',
		ghost: 'border border-gray-300 bg-transparent hover:bg-gray-50 active:bg-gray-100',
		danger: 'bg-error text-white hover:bg-red-600 active:bg-red-700'
	};

	const sizes = {
		sm: 'h-8 px-3 text-sm rounded',
		md: 'h-10 px-4 text-base rounded-md',
		lg: 'h-12 px-6 text-lg rounded-md'
	};

	let classes = $derived(`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`);
</script>

<button {type} {disabled} onclick={onclick} class={classes}>
	{@render children()}
</button>
