<script>
	import preview from '$lib/assets/openhighway.png';
	import '../project.css';
</script>

<section class="page">
	<div class="shell stack">
		<header>
			<h1 class="page-title">OpenHighways</h1>
			<p class="page-lede">
				I built OpenHighways to bring UK traffic cameras together on a live map, with
				camera images and computer-vision vehicle counting.
			</p>
		</header>

		<div class="project-actions">
			<a class="btn" href="https://openhighways.uk" target="_blank" rel="noopener noreferrer">Explore the live map</a>
			<a class="btn btn-outline" href="https://github.com/JamesDillonDev/openhighways" target="_blank" rel="noopener noreferrer">View the source on GitHub</a>
		</div>

		<figure class="project-preview">
			<img src={preview} alt="OpenHighways showing UK traffic cameras on an interactive map" />
			<figcaption>The OpenHighways map, bringing traffic camera feeds into one place.</figcaption>
		</figure>

		<section class="prose project-details">
			<h2>What it does</h2>
			<p>
				The map lets you explore public traffic camera images and see vehicle counts alongside
				them. It combines camera data from different providers into one interface, so you can
				look at road conditions without switching between separate sites.
			</p>
		</section>

		<section class="prose project-details">
			<h2>Behind the project</h2>
			<p>
				OpenHighways connects data collection, computer vision and an interactive web map.
				The code is open source: the repository documents the camera sources and how to run
				the project yourself.
			</p>
		</section>

		<p class="prose">
			<a href="/selfhosted">Explore my other projects</a> or
			<a href="/contact">get in touch about my work</a>.
		</p>
	</div>
</section>
