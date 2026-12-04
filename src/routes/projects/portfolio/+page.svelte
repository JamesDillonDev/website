<section class="page">
	<div class="shell stack">
		<header>
			<h1 class="page-title">This Website</h1>
			<p class="page-lede">A place for my software and engineering projects, built with SvelteKit and served from a custom Docker image.</p>
		</header>

		<section class="prose project-details">
			<h2>Building my own space</h2>
			<p>I built jamesdillon.uk to bring my projects, work experience and coursework together. It gives me somewhere to explain what I have built and share the detail behind my CV.</p>
			<p>The site uses SvelteKit, with individual pages for each project, downloadable coursework and a contact form.</p>
		</section>

		<section class="prose project-details">
			<h2>Self hosting with Docker</h2>
			<p>This site itself is self-hosted, built with SvelteKit and served from a custom Docker image. Pushing changes to the Git repository triggers a build of a new image, which my server then automatically pulls and updates to, so deployments need no manual steps beyond a <code>git push</code>.</p>
		</section>

		<section class="prose project-details">
			<h2>Designing the experience</h2>
			<p>The project gallery uses app icons with a short description beside each one. Each tile opens the full write-up, and the layout adapts from a desktop grid to a single column on a phone.</p>
			<p>Page titles, descriptions and a sitemap help make the articles discoverable. Keyboard focus styles and reduced-motion support are part of the design too.</p>
		</section>

		<div class="project-actions"><a class="btn" href="https://github.com/JamesDillonDev/website" target="_blank" rel="noopener noreferrer">View the source on GitHub</a><a class="btn btn-outline" href="/selfhosted">Explore my other projects</a></div>
	</div>
</section>
