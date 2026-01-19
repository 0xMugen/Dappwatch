<script lang="ts">
	import type { Stage } from '$lib/types';
	import InfoHover from '../ui/InfoHover.svelte';

	interface Props {
		stage: Stage;
		showInfo?: boolean;
		size?: 'sm' | 'md';
		class?: string;
	}

	let { stage, showInfo = false, size = 'md', class: className = '' }: Props = $props();

	const stageConfig: Record<Stage, { label: string; color: string; info: string }> = {
		0: {
			label: 'Stage 0',
			color: 'bg-[var(--color-stage-0)] text-white border-red-600',
			info: 'Fully offchain or barely onchain. Core functionality relies on centralized infrastructure with minimal onchain components.'
		},
		1: {
			label: 'Stage 1',
			color: 'bg-[var(--color-stage-1)] text-white border-yellow-600',
			info: 'Onchain with some core dependencies that are offchain (like a server). Smart contracts are deployed but rely on centralized services.'
		},
		2: {
			label: 'Stage 2',
			color: 'bg-[var(--color-stage-2)] text-white border-green-600',
			info: 'Fully decentralized. Users can run the entire application themselves - all critical components are either onchain or can be self-hosted.'
		}
	};

	const config = $derived(stageConfig[stage]);

	const sizes = {
		sm: 'h-5 px-2 text-xs',
		md: 'h-6 px-3 text-sm'
	};

	let classes = $derived(
		`inline-flex items-center gap-1.5 font-semibold rounded-full border ${config.color} ${sizes[size]} ${className}`
	);
</script>

<div class="inline-flex items-center gap-1.5">
	<span class={classes}>
		{config.label}
	</span>
	{#if showInfo}
		<InfoHover content={config.info} />
	{/if}
</div>
