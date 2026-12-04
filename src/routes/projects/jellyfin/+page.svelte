<script>
	import library from '$lib/assets/jellyfinMovies.png';
	import dashboard from '$lib/assets/jellyfindashboard.png';
</script>

<section class="page">
	<div class="shell stack">
		<header>
			<h1 class="page-title">Jellyfin</h1>
			<p class="page-lede">A central place to organise and stream our media, running as part of my home lab.</p>
		</header>

		<figure class="project-preview"><img src={library} alt="My Jellyfin movie and TV library view" /><figcaption>The media library interface in Jellyfin.</figcaption></figure>

		<section class="prose project-details">
			<h2>A media service I control</h2>
			<p>I run Jellyfin as part of my home lab, providing a fully self-hosted way to organise and stream our media from a system I control.</p>
			<p>It includes CDs my family owns that I have ripped and stored on the server, creating a single central library for our music collection.</p>
		</section>

		<section class="prose project-details">
			<h2>Built for everyday use</h2>
			<p>Like the rest of my setup, the focus is on reliability and ease of use, so it feels like a practical family media service rather than another project that needs constant maintenance.</p>
		</section>

		<figure class="project-preview"><img src={dashboard} alt="Jellyfin dashboard with suggestions and continue watching" loading="lazy" /><figcaption>Suggestions and a way to pick up where you left off.</figcaption></figure>

		<div class="project-actions"><a class="btn" href="/contact">Ask me about this project</a><a class="btn btn-outline" href="/selfhosted">Explore my other projects</a></div>
	</div>
</section>
