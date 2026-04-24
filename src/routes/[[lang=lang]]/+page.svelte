<script lang="ts">
	import { t, pathPrefix } from '$lib/i18n';
	export let data: import('./$types').PageData;
	$: ({ posts, lang } = data);
	$: prefix = pathPrefix(lang);
	$: strings = t(lang);
</script>

<svelte:head>
	<title>{strings.homeTitle}</title>
</svelte:head>

<section class="hero">
	<div class="container">
		<h1>RAW<span class="dot">.</span>SCRIPTS</h1>
		<p class="tagline">{strings.tagline}</p>
	</div>
</section>

<section class="container">
	<div class="posts-grid">
		{#each posts as post}
			<a class="post-card" href="{prefix}/post/{post.slug}/">
				<div class="cover">
					{#if post.cover}
						<img src={post.cover} alt={post.coverAlt ?? post.title} loading="lazy" />
					{/if}
				</div>
				<div class="body">
					<div class="byline">{post.author}<br />{post.displayDate ?? post.date}</div>
					<h3>{post.title}</h3>
					<p class="excerpt">{post.excerpt}</p>
				</div>
			</a>
		{/each}
	</div>
</section>
