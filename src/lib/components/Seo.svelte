<script>
	import { page } from '$app/state';
	import portrait from '$lib/assets/me.jpg';
	import openHighways from '$lib/assets/openhighway.png';
	import { pageMetadata, siteUrl } from '$lib/seo.js';

	const personId = `${siteUrl}/#person`;
	const websiteId = `${siteUrl}/#website`;
	let metadata = $derived(page.status < 400 ? pageMetadata[page.url.pathname] : undefined);
	let canonical = $derived(new URL(page.url.pathname, siteUrl).href);
	let image = $derived(new URL(page.url.pathname === '/projects/openhighways' ? openHighways : portrait, siteUrl).href);
	let imageAlt = $derived(page.url.pathname === '/projects/openhighways' ? 'OpenHighways UK traffic camera map' : 'Portrait of James Dillon');
	let isProfile = $derived(page.url.pathname === '/' || page.url.pathname === '/about');
	let structuredData = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': websiteId,
				url: `${siteUrl}/`,
				name: 'James Dillon',
				inLanguage: 'en-GB',
				publisher: { '@id': personId }
			},
			{
				'@type': 'Person',
				'@id': personId,
				name: 'James Dillon',
				url: `${siteUrl}/`,
				image: new URL(portrait, siteUrl).href,
				jobTitle: 'Junior Software Engineer',
				sameAs: ['https://github.com/JamesDillonDev', 'https://www.linkedin.com/in/jamesdillondev/']
			},
			{
				'@type': isProfile ? 'ProfilePage' : 'WebPage',
				'@id': `${canonical}#webpage`,
				url: canonical,
				name: metadata?.title,
				description: metadata?.description,
				inLanguage: 'en-GB',
				isPartOf: { '@id': websiteId },
				...(isProfile ? { mainEntity: { '@id': personId } } : { author: { '@id': personId } })
			}
		]
	});
</script>

<svelte:head>
	{#if metadata}
		<title>{metadata.title}</title>
		<meta name="description" content={metadata.description} />
		<link rel="canonical" href={canonical} />
		<meta name="robots" content="max-image-preview:large" />
		<meta property="og:type" content="website" />
		<meta property="og:site_name" content="James Dillon" />
		<meta property="og:locale" content="en_GB" />
		<meta property="og:title" content={metadata.title} />
		<meta property="og:description" content={metadata.description} />
		<meta property="og:url" content={canonical} />
		<meta property="og:image" content={image} />
		<meta property="og:image:alt" content={imageAlt} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={metadata.title} />
		<meta name="twitter:description" content={metadata.description} />
		<meta name="twitter:image" content={image} />
		<meta name="twitter:image:alt" content={imageAlt} />
		{@html `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`}
	{:else}
		<title>Page unavailable | James Dillon</title>
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>
