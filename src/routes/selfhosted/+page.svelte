<script>
	import openHighwaysLogo from '$lib/assets/openhighways-logo.png';
	import meshCoreIcon from '$lib/assets/meshcore-icon.png';
	import homeAssistantLogo from '$lib/assets/homelogo.png';
	import jellyfinLogo from '$lib/assets/jellyfinLogo.png';
	import websiteIcon from '$lib/assets/favicon.ico';
	import './software.css';

	const projects = [
		{
			href: '/projects/openhighways',
			title: 'OpenHighways',
			summary: 'A live UK traffic camera map with vehicle counting.',
			image: openHighwaysLogo,
			background: '#fff',
			imageClass: 'app-logo'
		},
		{
			href: '/projects/meshcore',
			title: 'MeshCore',
			summary: 'My repeater and portable node for messaging on the go.',
			image: meshCoreIcon,
			background: '#fff',
			imageClass: 'app-logo'
		},
		{
			href: '/projects/home-assistant',
			title: 'Home Assistant',
			summary: 'Smart home controls, Zigbee sensors and automations.',
			image: homeAssistantLogo,
			background: '#18b6e5',
			imageClass: 'app-logo'
		},
		{
			href: '/projects/jellyfin',
			title: 'Jellyfin',
			summary: 'A self-hosted media library for the family.',
			image: jellyfinLogo,
			background: '#000b23',
			imageClass: 'app-logo'
		},
		{
			href: '/projects/portfolio',
			title: 'This Website',
			summary: 'My SvelteKit portfolio, self-hosted with Docker.',
			image: websiteIcon,
			background: '#f4f5f6',
			imageClass: 'website-icon'
		}
	];
</script>

<section class="page software-page">
	<div class="shell project-index">
		<header class="projects-header">
			<h1 class="page-title">Projects &amp; Self Hosted</h1>
			<p class="page-lede">My software and hardware projects, and the services I run at home.</p>
		</header>

		<ul class="project-grid" aria-label="Project articles">
			{#each projects as project (project.href)}
				<li>
					<a class="project-card" href={project.href}>
						<span class="app-tile" style:--tile-background={project.background}>
							<img class={project.imageClass} src={project.image} alt="" width="160" height="160" />
						</span>
						<div class="project-copy">
							<h2>{project.title}</h2>
							<p>{project.summary}</p>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
