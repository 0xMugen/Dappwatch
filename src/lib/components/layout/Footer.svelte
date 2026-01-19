<script lang="ts">
	import PageContainer from './PageContainer.svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-gray-200 bg-gray-50 mt-auto">
	<PageContainer>
		<div class="py-8">
			<div class="flex flex-col md:flex-row justify-between items-center gap-4">
				<!-- Left side -->
				<div class="flex items-center gap-2 text-sm text-gray-600">
					<span>© {currentYear} DappWatch</span>
					<span class="text-gray-400">•</span>
					<span>Tracking dApp decentralization</span>
				</div>

				<!-- Right side -->
				<div class="flex items-center gap-6 text-sm">
					<a
						href="/about"
						class="text-gray-600 hover:text-primary-600 transition-colors"
					>
						Methodology
					</a>
					<a
						href="https://github.com"
						target="_blank"
						rel="noopener noreferrer"
						class="text-gray-600 hover:text-primary-600 transition-colors"
					>
						GitHub
					</a>
					<a
						href="https://twitter.com"
						target="_blank"
						rel="noopener noreferrer"
						class="text-gray-600 hover:text-primary-600 transition-colors"
					>
						Twitter
					</a>
				</div>
			</div>

			<div class="mt-6 text-xs text-gray-500 text-center md:text-left">
				<p>
					DappWatch is an open-source project for tracking decentralization metrics of
					blockchain applications. Data is manually curated and verified.
				</p>
			</div>
		</div>
	</PageContainer>
</footer>
