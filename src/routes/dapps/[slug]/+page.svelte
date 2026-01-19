<script lang="ts">
	import type { PageData } from './$types';
	import PageContainer from '$lib/components/layout/PageContainer.svelte';
	import StageBadge from '$lib/components/dapp/StageBadge.svelte';
	import CategoryBadge from '$lib/components/dapp/CategoryBadge.svelte';
	import DappLogo from '$lib/components/dapp/DappLogo.svelte';
	import InfoHover from '$lib/components/ui/InfoHover.svelte';
	import { formatDate, formatAddress } from '$lib/utils';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
	const { dapp } = data;
</script>

<svelte:head>
	<title>{dapp.name} - DappWatch</title>
	<meta name="description" content="Decentralization metrics for {dapp.name}" />
</svelte:head>

<PageContainer class="py-8">
	<!-- Back Button -->
	<div class="mb-6">
		<a href="/" class="text-sm text-gray-600 hover:text-primary-600 transition-colors">
			← Back to all dApps
		</a>
	</div>

	<!-- Hero Section -->
	<div class="bg-white rounded-lg border border-gray-200 p-8 mb-6">
		<div class="flex items-start gap-6">
			<DappLogo name={dapp.name} logoUrl={dapp.logoUrl} size="lg" />

			<div class="flex-1">
				<div class="flex items-center gap-3 mb-2">
					<h1 class="text-3xl font-bold text-gray-900">{dapp.name}</h1>
					{#if dapp.category}
						<CategoryBadge category={dapp.category.name} />
					{/if}
				</div>

				<p class="text-gray-600 mb-4">{dapp.description}</p>

				<div class="flex items-center gap-4">
					<StageBadge stage={dapp.stage} showInfo={true} />

					{#if dapp.launchDate}
						<span class="text-sm text-gray-500">
							Launched: {formatDate(dapp.launchDate, 'long')}
						</span>
					{/if}
				</div>

				<!-- Links -->
				<div class="flex gap-4 mt-4">
					{#if dapp.websiteUrl}
						<a
							href={dapp.websiteUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="text-sm text-primary-600 hover:text-primary-700 underline"
						>
							Website
						</a>
					{/if}
					{#if dapp.githubUrl}
						<a
							href={dapp.githubUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="text-sm text-primary-600 hover:text-primary-700 underline"
						>
							GitHub
						</a>
					{/if}
					{#if dapp.documentationUrl}
						<a
							href={dapp.documentationUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="text-sm text-primary-600 hover:text-primary-700 underline"
						>
							Documentation
						</a>
					{/if}
					{#if dapp.twitterUrl}
						<a
							href={dapp.twitterUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="text-sm text-primary-600 hover:text-primary-700 underline"
						>
							Twitter
						</a>
					{/if}
				</div>
			</div>
		</div>
	</div>

	<!-- Stage Summary -->
	{#if dapp.stageSummary}
		<div class="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-2">Stage Assessment</h2>
			<p class="text-gray-700">{dapp.stageSummary}</p>
		</div>
	{/if}

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<!-- Audits -->
		<div class="bg-white rounded-lg border border-gray-200 p-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Security Audits</h2>

			{#if dapp.audits.length > 0}
				<div class="space-y-4">
					{#each dapp.audits as audit}
						<div class="border-l-4 border-primary-500 pl-4">
							<div class="font-medium text-gray-900">
								{audit.auditor?.name || 'Unknown Auditor'}
							</div>
							<div class="text-sm text-gray-600">
								{formatDate(audit.auditDate, 'long')}
							</div>
							{#if audit.scope}
								<div class="text-sm text-gray-500 mt-1">
									Scope: {audit.scope}
								</div>
							{/if}
							{#if audit.reportUrl}
								<a
									href={audit.reportUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="text-sm text-primary-600 hover:text-primary-700 underline mt-1 inline-block"
								>
									View Report
								</a>
							{/if}
						</div>
					{/each}
				</div>
			{:else}
				<p class="text-gray-500">No audits recorded</p>
			{/if}
		</div>

		<!-- Contract Addresses -->
		<div class="bg-white rounded-lg border border-gray-200 p-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Smart Contracts</h2>

			{#if Object.keys(dapp.contractAddresses).length > 0}
				<div class="space-y-3">
					{#each Object.entries(dapp.contractAddresses) as [chain, addresses]}
						<div>
							<div class="text-sm font-medium text-gray-700 mb-1 capitalize">{chain}</div>
							{#each addresses as address}
								<div class="font-mono text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
									{formatAddress(address, 10, 8)}
								</div>
							{/each}
						</div>
					{/each}
				</div>
			{:else}
				<p class="text-gray-500">No contract addresses recorded</p>
			{/if}
		</div>
	</div>

	<!-- Decentralization Factors -->
	{#if dapp.factors.length > 0}
		<div class="bg-white rounded-lg border border-gray-200 p-6 mt-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Decentralization Factors</h2>

			<div class="space-y-4">
				{#each dapp.factors as dappFactor}
					{#if dappFactor.factor}
						<div class="border-b border-gray-100 pb-3 last:border-0">
							<div class="flex items-start justify-between gap-2">
								<div class="flex-1">
									<div class="flex items-center gap-2">
										<span class="font-medium text-gray-900">
											{dappFactor.factor.name}
										</span>
										<InfoHover content={dappFactor.factor.hoverInfo} />
									</div>
									<p class="text-sm text-gray-600 mt-1">
										{dappFactor.factor.description}
									</p>
								</div>

								<div class="text-sm font-medium text-gray-900">
									{#if dappFactor.valueType === 'boolean'}
										{dappFactor.valueBoolean ? '✓ Yes' : '✗ No'}
									{:else if dappFactor.valueType === 'string'}
										{dappFactor.valueString}
									{:else if dappFactor.valueType === 'number'}
										{dappFactor.valueNumber}
									{:else if dappFactor.valueType === 'json'}
										{JSON.stringify(dappFactor.valueJson)}
									{/if}
								</div>
							</div>

							{#if dappFactor.notes}
								<div class="text-sm text-gray-500 mt-2 italic">
									Note: {dappFactor.notes}
								</div>
							{/if}
						</div>
					{/if}
				{/each}
			</div>
		</div>
	{/if}

	<!-- Governance -->
	{#if dapp.governanceModels.length > 0}
		<div class="bg-white rounded-lg border border-gray-200 p-6 mt-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Governance</h2>

			<div class="space-y-4">
				{#each dapp.governanceModels as governance}
					<div>
						<div class="font-medium text-gray-900 capitalize">{governance.modelType}</div>
						{#if governance.details}
							<p class="text-sm text-gray-600 mt-1">{governance.details}</p>
						{/if}

						{#if governance.multisigThreshold && governance.multisigTotal}
							<div class="text-sm text-gray-600 mt-1">
								Multisig: {governance.multisigThreshold} of {governance.multisigTotal} required
							</div>
						{/if}

						{#if governance.timelockDurationHours}
							<div class="text-sm text-gray-600 mt-1">
								Timelock: {governance.timelockDurationHours} hours
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<!-- Dependencies -->
	{#if dapp.dependencies.length > 0}
		<div class="bg-white rounded-lg border border-gray-200 p-6 mt-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Dependencies</h2>

			<div class="space-y-3">
				{#each dapp.dependencies as dep}
					<div class="flex items-start justify-between gap-4">
						<div class="flex-1">
							<div class="font-medium text-gray-900 capitalize">
								{dep.dependencyType}: {dep.name}
							</div>
							{#if dep.description}
								<p class="text-sm text-gray-600 mt-1">{dep.description}</p>
							{/if}
						</div>

						<div class="flex gap-2 text-xs">
							{#if dep.isCentralized}
								<span class="px-2 py-1 bg-yellow-100 text-yellow-800 rounded">
									Centralized
								</span>
							{:else}
								<span class="px-2 py-1 bg-green-100 text-green-800 rounded">
									Decentralized
								</span>
							{/if}

							{#if dep.isOpenSource !== null}
								{#if dep.isOpenSource}
									<span class="px-2 py-1 bg-blue-100 text-blue-800 rounded">
										Open Source
									</span>
								{:else}
									<span class="px-2 py-1 bg-gray-100 text-gray-800 rounded">
										Closed Source
									</span>
								{/if}
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<!-- Data Storage -->
	{#if dapp.dataStorage.length > 0}
		<div class="bg-white rounded-lg border border-gray-200 p-6 mt-6">
			<h2 class="text-lg font-semibold text-gray-900 mb-4">Data Storage</h2>

			<div class="space-y-3">
				{#each dapp.dataStorage as storage}
					<div class="flex items-center justify-between">
						<div>
							<span class="font-medium text-gray-900 capitalize">{storage.storageType}</span>
							{#if storage.details}
								<span class="text-sm text-gray-600 ml-2">- {storage.details}</span>
							{/if}
						</div>
						{#if storage.isPrimary}
							<span class="text-xs px-2 py-1 bg-primary-100 text-primary-800 rounded">
								Primary
							</span>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	{/if}
</PageContainer>
