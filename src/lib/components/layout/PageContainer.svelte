<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		class?: string;
		children: Snippet;
	}

	let { class: className = '', children }: Props = $props();
</script>

<div class="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 {className}">
	{@render children()}
</div>
