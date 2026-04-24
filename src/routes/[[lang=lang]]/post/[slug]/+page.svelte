<script lang="ts">
	export let data: import('./$types').PageData;
	$: meta = data.meta;
</script>

<svelte:head>
	<title>{meta.title} – RAW.</title>
	<meta name="description" content={meta.excerpt} />
</svelte:head>

<article class="article">
	<header>
		<h1>{meta.title}</h1>
		<div class="meta">
			<span>{meta.displayDate ?? meta.date}</span>
			<span>{meta.author}</span>
			{#if meta.readingTime}<span>{meta.readingTime}</span>{/if}
		</div>
	</header>
	<div class="prose">
		<svelte:component this={data.content} />
	</div>
</article>
