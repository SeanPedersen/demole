<script lang="ts">
	import { page } from '$app/stores';
	import { pathPrefix, langFromParams } from '$lib/i18n';
	import type { Lang } from '$lib/posts';

	let menuOpen = false;

	$: path = $page.url.pathname;
	$: currentLang = langFromParams($page.params.lang);
	$: otherLang = (currentLang === 'en' ? 'de' : 'en') as Lang;

	$: links = [
		{ href: `${pathPrefix(currentLang)}/`, label: 'Scripts' },
		{ href: `${pathPrefix(currentLang)}/work/`, label: 'Work' },
		{ href: `${pathPrefix(currentLang)}/contact/`, label: 'Contact' }
	];

	function isActive(href: string): boolean {
		const prefix = pathPrefix(currentLang);
		const homePath = `${prefix}/`;
		if (href === homePath) {
			const prefixed = (p: string) => prefix === '' ? p : p.startsWith(prefix);
			if (currentLang === 'de') {
				return (
					path === '/' ||
					(path.startsWith('/post') && !path.startsWith('/en')) ||
					(path.startsWith('/page') && !path.startsWith('/en'))
				);
			}
			return path === '/en/' || path.startsWith('/en/post') || path.startsWith('/en/page');
		}
		return path.startsWith(href);
	}

	$: switchHref = computeSwitchHref(path, currentLang, otherLang, $page.data);

	function computeSwitchHref(
		p: string,
		cur: Lang,
		other: Lang,
		data: Record<string, unknown>
	): string {
		const meta = data?.meta as { translationSlug?: string } | undefined;
		const onPost = /^\/(en\/)?post\//.test(p);
		if (onPost && meta?.translationSlug) {
			return `${pathPrefix(other)}/post/${meta.translationSlug}/`;
		}
		const base = cur === 'en' ? p.replace(/^\/en(\/|$)/, '/') : p;
		return `${pathPrefix(other)}${base === '' ? '/' : base}`;
	}

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	function closeMenu() {
		menuOpen = false;
	}
</script>

<header class="site-header" class:menu-open={menuOpen}>
	<div class="bar">
		<div class="cell brand"><a href={pathPrefix(currentLang) + '/'} on:click={closeMenu}>RAW</a></div>
		<button
			class="hamburger"
			class:is-open={menuOpen}
			aria-label="Menu"
			aria-expanded={menuOpen}
			on:click={toggleMenu}
		>
			<span></span>
			<span></span>
			<span></span>
		</button>
		{#each links as link}
			<div class="cell nav-cell">
				<a
					href={link.href}
					class="nav-item"
					class:active={isActive(link.href)}
					on:click={closeMenu}
				>{link.label}</a>
			</div>
		{/each}
		<div class="cell lang-cell">
			<div class="lang-toggle" role="group" aria-label="Language">
				{#if currentLang === 'de'}
					<span class="lang-opt active">DE</span>
					<span class="lang-sep" aria-hidden="true">/</span>
					<a class="lang-opt" href={switchHref} on:click={closeMenu}>EN</a>
				{:else}
					<a class="lang-opt" href={switchHref} on:click={closeMenu}>DE</a>
					<span class="lang-sep" aria-hidden="true">/</span>
					<span class="lang-opt active">EN</span>
				{/if}
			</div>
		</div>
	</div>
</header>
