<script lang="ts">
	export let data: import('./$types').PageData;
	$: en = data.lang === 'en';
</script>

<svelte:head>
	<title>Work – RAW.</title>
</svelte:head>

<section class="container page work-page">
	<h1>Work</h1>

	<article class="work-item">
		<div class="visual">
			<img src="/images/work-pott.webp" alt="Das ist der Pott" loading="lazy" />
		</div>
		<div class="work-body">
			{#if en}
				<h2>Screenplay “Das ist der Pott”</h2>
				<p><strong>Working title:</strong> Das ist der Pott</p>
				<p><strong>Feature film</strong> – Comedy/Road movie – 100 minutes</p>
				<p><strong>Synopsis:</strong></p>
				<p>
					Two washed-up Ruhrpott originals, a spirited runaway, and a rickety van — on a chaotic
					journey to the football final in Milan they battle timetables, prejudice, and
					themselves. A road trip full of beer, spunk, and rediscovered dignity.
				</p>
				<p><strong>Status:</strong> Seeking production</p>
			{:else}
				<h2>Drehbuch „Das ist der Pott"</h2>
				<p><strong>Arbeitstitel:</strong> Das ist der Pott</p>
				<p><strong>Spielfilm</strong> – Komödie/Roadmovie – 100 Minuten</p>
				<p><strong>Kurzinhalt:</strong></p>
				<p>
					Zwei abgehängte Ruhrpott-Originale, eine aufgeweckte Ausreißerin und ein klappriger Van –
					auf der chaotischen Reise zum Fußballfinale in Mailand kämpfen sie gegen Fahrpläne,
					Vorurteile und sich selbst. Ein Roadtrip voller Bier, Bock und neuer Würde.
				</p>
				<p><strong>Status:</strong> Auf Produktionssuche</p>
			{/if}
		</div>
	</article>

	<article class="work-item">
		<div class="visual">
			<img src="/images/work-abgruende.webp" alt="Abgründe" loading="lazy" />
		</div>
		<div class="work-body">
			{#if en}
				<h2><a href="https://www.amazon.de/Abgr%C3%BCnde-Life-Story-Philip-Lortz/dp/3710824397" target="_blank" rel="noopener noreferrer">Book “Abgründe”</a></h2>
				<p>60 pages</p>
				<p>Nine short stories across various genres</p>
				<p>ISBN-13: 9783710824395</p>
				<p>Publisher: story.one publishing</p>
				<p>Release date: 2023-02-23</p>
			{:else}
				<h2><a href="https://www.amazon.de/Abgr%C3%BCnde-Life-Story-Philip-Lortz/dp/3710824397" target="_blank" rel="noopener noreferrer">Buch „Abgründe"</a></h2>
				<p>60 Seiten</p>
				<p>Neun Kurzgeschichten verschiedener Genres</p>
				<p>ISBN-13: 9783710824395</p>
				<p>Verlag: story.one publishing</p>
				<p>Erscheinungsdatum: 23.02.2023</p>
			{/if}
		</div>
	</article>
</section>
