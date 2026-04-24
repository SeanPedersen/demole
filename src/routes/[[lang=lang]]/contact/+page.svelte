<script lang="ts">
	export let data: import("./$types").PageData;
	$: en = data.lang === "en";
</script>

<svelte:head>
	<title>Contact – RAW.</title>
</svelte:head>

<section class="container page">
	<h1>Thoughts, Info, Work, Hate</h1>
	<div class="contact-prose">
		{#if en}
			<p>
				Philip Demole Lortz – writer with a focus on creative writing.
				Background in editorial work, marketing, and cultural projects;
				text formats from screenplay to web copy and campaign.
			</p>
			<p>
				For project enquiries, production interest, or collaborations:
				<a href="mailto:philip-lortz@gmx.de">philip-lortz@gmx.de</a>
			</p>
		{:else}
			<p>
				Philip Demole Lortz – Autor mit einem Schwerpunkt auf kreativem
				Schreiben. Erfahrungen in Redaktion, Marketing und Kulturarbeit;
				Textformate vom Drehbuch bis zur Webcopy und Kampagne.
			</p>
			<p>
				Für Projektanfragen, Produktionsinteresse oder Kooperationen:
				<a href="mailto:philip-lortz@gmx.de">philip-lortz@gmx.de</a>
			</p>
		{/if}
	</div>
</section>
