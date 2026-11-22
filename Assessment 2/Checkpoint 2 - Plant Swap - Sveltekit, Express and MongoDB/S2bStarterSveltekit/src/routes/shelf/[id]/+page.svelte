<script>
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.plant.name} | Plant Swap Shelf</title>
</svelte:head>

<main>
	<p><a href="/shelf">← Back to the shelf</a></p>
	<article>
		<h1>{data.plant.name}</h1>
		<dl>
			<dt>Species</dt>
			<dd>{data.plant.species}</dd>
			<dt>Light needs</dt>
			<dd>{data.plant.lightNeeds}</dd>
			<dt>Swap status</dt>
			<dd>{data.plant.swapped ? 'Swapped' : 'Available'}</dd>
		</dl>
	</article>
</main>

<style>
	main {
		max-width: 36rem;
		margin: 2rem auto;
		padding: 0 1.5rem;
		font-family: system-ui, sans-serif;
	}
	article {
		background: #f3f7f0;
		border-left: 6px solid #6b8e4e;
		padding: 1rem 1.5rem;
		border-radius: 4px;
	}
	dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.75rem 1rem;
	}
	dt {
		font-weight: 700;
	}
	dd {
		margin: 0;
	}
</style>
