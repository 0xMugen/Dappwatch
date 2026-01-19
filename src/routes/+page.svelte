<script lang="ts">
	import type { PageData } from './$types';
	import PageContainer from '$lib/components/layout/PageContainer.svelte';
	import StageBadge from '$lib/components/dapp/StageBadge.svelte';
	import CategoryBadge from '$lib/components/dapp/CategoryBadge.svelte';
	import AuditBadge from '$lib/components/dapp/AuditBadge.svelte';
	import DappLogo from '$lib/components/dapp/DappLogo.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<svelte:head>
	<title>DappWatch - Track dApp Decentralization</title>
	<meta name="description" content="Track and compare decentralization metrics of blockchain applications" />
</svelte:head>

<PageContainer class="py-8">
	<!-- Header Section -->
	<div class="mb-8">
		<h1 class="text-4xl font-bold text-gray-900 mb-2">dApp Decentralization Tracker</h1>
		<p class="text-lg text-gray-600">
			Tracking {data.stats.totalDapps} dApps across {data.categories.length} categories
		</p>

		<!-- Stats -->
		<div class="flex gap-6 mt-4 text-sm">
			<div class="flex items-center gap-2">
				<div class="w-3 h-3 rounded-full bg-[var(--color-stage-0)]"></div>
				<span class="text-gray-700">Stage 0: {data.stats.stage0Count}</span>
			</div>
			<div class="flex items-center gap-2">
				<div class="w-3 h-3 rounded-full bg-[var(--color-stage-1)]"></div>
				<span class="text-gray-700">Stage 1: {data.stats.stage1Count}</span>
			</div>
			<div class="flex items-center gap-2">
				<div class="w-3 h-3 rounded-full bg-[var(--color-stage-2)]"></div>
				<span class="text-gray-700">Stage 2: {data.stats.stage2Count}</span>
			</div>
		</div>
	</div>

	<!-- dApps Table -->
	<div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead class="bg-gray-50 border-b border-gray-200">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
							dApp
						</th>
						<th class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
							Category
						</th>
						<th class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
							Stage
						</th>
						<th class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
							Audits
						</th>
						<th class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
							Indexer
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200">
					{#each data.dapps as dapp}
						<tr class="hover:bg-gray-50 transition-colors cursor-pointer" onclick={() => (window.location.href = `/dapps/${dapp.slug}`)}>
							<td class="px-6 py-4">
								<div class="flex items-center gap-3">
									<DappLogo name={dapp.name} logoUrl={dapp.logoUrl} size="sm" />
									<div>
										<div class="font-medium text-gray-900">{dapp.name}</div>
									</div>
								</div>
							</td>
							<td class="px-6 py-4">
								{#if dapp.categoryName}
									<CategoryBadge category={dapp.categoryName} />
								{:else}
									<span class="text-gray-400 text-sm">—</span>
								{/if}
							</td>
							<td class="px-6 py-4">
								<StageBadge stage={dapp.stage} showInfo={true} />
							</td>
							<td class="px-6 py-4">
								<AuditBadge count={dapp.auditCount} auditors={dapp.auditors} />
							</td>
							<td class="px-6 py-4">
								<span class="text-sm text-gray-700">
									{dapp.indexerType || '—'}
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	{#if data.dapps.length === 0}
		<div class="text-center py-12">
			<p class="text-gray-500">No dApps found</p>
		</div>
	{/if}
</PageContainer>
