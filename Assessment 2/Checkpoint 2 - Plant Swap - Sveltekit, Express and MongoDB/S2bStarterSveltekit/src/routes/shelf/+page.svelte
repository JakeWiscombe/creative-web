<script>
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();
	let name = $state('');
	let species = $state('');
	let lightNeeds = $state('medium');
	let submitting = $state(false);
	let submitError = $state('');
	let listError = $state('');
	let plants = $derived(data.plants);

	async function handleSubmit(event) {
		event.preventDefault();
		submitting = true;
		submitError = '';

		try {
			const res = await fetch('/api/plants', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, species, lightNeeds })
			});
			if (!res.ok) {
				throw new Error(`Request failed with status ${res.status}`);
			}

			await res.json();
			await invalidateAll();
			name = '';
			species = '';
			lightNeeds = 'medium';
		} catch (err) {
			submitError = 'Could not add that plant. Is the API running?';
			console.error(err);
		} finally {
			submitting = false;
		}
	}

	async function toggleSwapped(plant) {
		listError = '';
		try {
			const res = await fetch(`/api/plants/${encodeURIComponent(plant.id)}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ swapped: !plant.swapped })
			});
			if (!res.ok) {
				throw new Error(`Request failed with status ${res.status}`);
			}

			await res.json();
			await invalidateAll();
		} catch (err) {
			listError = 'Could not update that plant. Is the API running?';
			console.error(err);
		}
	}

	async function deletePlant(plant) {
		listError = '';
		try {
			const res = await fetch(`/api/plants/${encodeURIComponent(plant.id)}`, {
				method: 'DELETE'
			});
			if (!res.ok) {
				throw new Error(`Request failed with status ${res.status}`);
			}

			await invalidateAll();
		} catch (err) {
			listError = 'Could not delete that plant. Is the API running?';
			console.error(err);
		}
	}
</script>

<svelte:head>
	<title>Plant Swap Shelf</title>
	<meta
		name="description"
		content="Browse plants available for swapping and add one to the shelf."
	/>
</svelte:head>

<main>
	<h1>Plant Swap Shelf</h1>
	<p><a href="/">← Home</a></p>

	<nav aria-label="Filter plants by light needs">
		<a href="/shelf" data-sveltekit-reload aria-current={data.light ? undefined : 'page'}>All</a>
		<a
			href="/shelf?light=low"
			data-sveltekit-reload
			aria-current={data.light === 'low' ? 'page' : undefined}>Low</a
		>
		<a
			href="/shelf?light=medium"
			data-sveltekit-reload
			aria-current={data.light === 'medium' ? 'page' : undefined}>Medium</a
		>
		<a
			href="/shelf?light=bright"
			data-sveltekit-reload
			aria-current={data.light === 'bright' ? 'page' : undefined}>Bright</a
		>
	</nav>

	{#if listError}
		<p class="error" role="alert">{listError}</p>
	{/if}

	{#if plants.length}
		<ul class="plant-list">
			{#each plants as plant (plant.id)}
				<li class="plant-card">
					<div>
						<h2><a href={`/shelf/${encodeURIComponent(plant.id)}`}>{plant.name}</a></h2>
						<p class="species">{plant.species}</p>
						<p>Light: <strong>{plant.lightNeeds}</strong></p>
						<p>Status: <strong>{plant.swapped ? 'Swapped' : 'Available'}</strong></p>
					</div>
					<div class="buttons">
						<button onclick={() => toggleSwapped(plant)}>
							{plant.swapped ? 'Mark available' : 'Mark swapped'}
						</button>
						<button class="delete" onclick={() => deletePlant(plant)}>Delete</button>
					</div>
				</li>
			{/each}
		</ul>
	{:else}
		<p>No plants on this shelf yet.</p>
	{/if}

	<h2>Add a plant</h2>
	<form onsubmit={handleSubmit}>
		<label>
			Name
			<input type="text" bind:value={name} required />
		</label>
		<label>
			Species
			<input type="text" bind:value={species} required />
		</label>
		<label>
			Light needs
			<select bind:value={lightNeeds} required>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="bright">Bright</option>
			</select>
		</label>
		<button type="submit" disabled={submitting}>
			{submitting ? 'Adding…' : 'Add plant'}
		</button>
		{#if submitError}
			<p class="error" role="alert">{submitError}</p>
		{/if}
	</form>
</main>

<style>
	main {
		max-width: 42rem;
		margin: 2rem auto;
		padding: 0 1.5rem;
		font-family: system-ui, sans-serif;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin: 1.5rem 0;
	}
	nav a[aria-current='page'] {
		font-weight: 700;
		text-decoration-thickness: 0.15em;
	}
	.plant-list {
		list-style: none;
		padding: 0;
	}
	.plant-card {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		background: #f3f7f0;
		border-left: 6px solid #6b8e4e;
		padding: 0.75rem 1rem;
		margin-bottom: 0.75rem;
		border-radius: 4px;
	}
	.plant-card h2,
	.plant-card p {
		margin: 0.25rem 0;
	}
	.species {
		color: #596154;
		font-style: italic;
	}
	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		max-width: 22rem;
	}
	label {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.error {
		color: #b91c1c;
	}
	@media (max-width: 34rem) {
		.plant-card {
			align-items: flex-start;
			flex-direction: column;
		}
	}
</style>
