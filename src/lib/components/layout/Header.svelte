<script lang="ts">
	import PageContainer from './PageContainer.svelte';
</script>

<header class="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
	<PageContainer>
		<div class="flex h-16 items-center justify-between">
			<!-- Logo and Title -->
			<div class="flex items-center gap-6">
				<a href="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
					<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
						D
					</div>
					<span class="text-xl font-bold text-gray-900">DappWatch</span>
				</a>
			</div>

			<!-- Navigation -->
			<nav class="flex items-center gap-6">
				<a
					href="/"
					class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
				>
					dApps
				</a>
				<a
					href="/about"
					class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
				>
					About
				</a>
				<a
					href="https://github.com"
					target="_blank"
					rel="noopener noreferrer"
					class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
				>
					GitHub
				</a>
			</nav>
		</div>
	</PageContainer>
</header>
