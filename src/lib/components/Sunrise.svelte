<script lang="ts"></script>

<svg class="sunrise" viewBox="0 0 256 128" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
	<defs>
		<clipPath id="sunrise-disc">
			<path
				d="M8 128V96H16V72H24V64H32V48H40V40H48V32H64V24H72V16H96V8H160V16H184V24H192V32H208V40H216V48H224V64H232V72H240V96H248V128Z"
			/>
		</clipPath>
	</defs>
	<g clip-path="url(#sunrise-disc)">
		<rect class="cream" width="256" height="32" />
		<rect class="amber" y="36" width="256" height="44" />
		<rect class="tomato" y="86" width="256" height="42" />
		<rect class="ink" y="56" width="256" height="4" />
		<rect class="ink" y="104" width="256" height="6" />
	</g>
</svg>

<style>
	.sunrise {
		display: block;
		width: 256px;
		height: 128px;
	}
	.cream {
		fill: var(--cream);
	}
	.amber {
		fill: var(--accent);
	}
	.tomato {
		fill: var(--tomato);
	}
	.ink {
		fill: var(--bg);
	}

	@media (min-width: 1100px) {
		.sunrise {
			width: 512px;
			height: 256px;
		}
	}
</style>
