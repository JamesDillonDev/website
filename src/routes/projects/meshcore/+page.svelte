<script>
	import meshHops from '$lib/assets/mesh-hops.svg';
	import meshHopsMobile from '$lib/assets/mesh-hops-mobile.svg';
	import '../project.css';

	// Replace the repeater placeholder with '/images/meshcore/repeater.jpg'
	// after adding a personal photo under static/images/meshcore/.
	/** @type {Array<{ src: string | null, alt: string, title: string, caption: string, source?: string, sourceUrl?: string }>} */
	const setupPhotos = [
		{
			src: null,
			alt: 'My MeshCore repeater',
			title: 'My repeater',
			caption: 'My repeater sits high up in the house, away from power sockets. It runs on a battery with solar charging, so it doesn’t need to be plugged into the mains.'
		},
		{
			src: 'https://thepihut.com/cdn/shop/files/m5stack-cardputer-mesh-kit-for-meshtastic-m5stack-k152-1235056756_1000x.jpg?v=1777654391',
			alt: 'M5Stack Cardputer Mesh Kit product photo',
			title: 'My on-the-go node',
			caption: 'The M5Stack Cardputer Mesh Kit I use as my portable messaging node.',
			source: 'Product photo from The Pi Hut',
			sourceUrl: 'https://thepihut.com/products/m5stack-cardputer-mesh-kit-for-meshtastic'
		}
	];
</script>

<section class="page">
	<div class="shell stack">
		<header>
			<h1 class="page-title">MeshCore</h1>
			<p class="page-lede">My MeshCore repeater and portable node for messaging on the go.</p>
		</header>

		<section class="prose project-details">
			<h2>What is LoRa?</h2>
			<p>
				<a href="https://www.semtech.com/lora/what-is-lora" target="_blank" rel="noopener noreferrer">LoRa</a>
				is short for “long range”. It is a way of sending small amounts of data over radio
				while using very little power. In this project, it carries messages between devices
				without needing a mobile network or an internet connection.
			</p>
		</section>

		<section class="prose project-details">
			<h2>How a mesh network passes messages</h2>
			<p>
				MeshCore and Meshtastic are open-source projects that add messaging and networking
				software on top of LoRa radios. Their code is available for people to inspect,
				adapt and contribute to.
			</p>
			<p>
				When two devices cannot reach each other directly, a repeater in between can receive
				a message and transmit it onwards. Each journey from one device to the next is a
				“hop”. In MeshCore, repeaters do that forwarding; my portable companion node sends
				and receives messages without acting as a repeater.
			</p>
		</section>

		<figure class="mesh-diagram">
			<picture>
				<source media="(max-width: 40rem)" srcset={meshHopsMobile} />
				<img src={meshHops} alt="A portable node sends a message to a repeater over LoRa in hop one. The repeater forwards it to another node in hop two." width="960" height="160" />
			</picture>
			<figcaption>Two hops over LoRa.</figcaption>
		</figure>

		<section class="prose project-details">
			<h2>A backup way to stay in touch</h2>
			<p>
				Cyber attacks on critical infrastructure are one reason I wanted a backup way to
				communicate. If mobile networks or my internet connection are disrupted, this gives
				me another way to stay in touch with people on the local mesh over radio.
			</p>
		</section>

		<section class="prose project-details">
			<h2>Why I switched from Meshtastic</h2>
			<p>
				I initially tried Meshtastic, but found that MeshCore had better coverage in my area.
				I also found its messaging protocol more reliable for my use, so I switched to MeshCore
				for my repeater and portable messaging node.
			</p>
		</section>

		<section class="prose project-details">
			<h2>My setup</h2>
			<p>
				I use the portable node to communicate on the go, while the repeater helps pass
				messages across the local mesh. Actual reach depends on the radio link and the
				surrounding network.
			</p>

			<div class="setup-photos">
				{#each setupPhotos as photo (photo.title)}
					<figure class="setup-photo">
						<figcaption>
							<h3>{photo.title}</h3>
							<p>{photo.caption}</p>
						</figcaption>
						{#if photo.src}
							<img src={photo.src} alt={photo.alt} loading="lazy" width="960" height="720" />
						{:else}
							<p class="photo-pending">Photo coming soon.</p>
						{/if}
						{#if photo.sourceUrl}<a class="photo-credit" href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.source}</a>{/if}
					</figure>
				{/each}
			</div>
		</section>

		<section class="prose project-details">
			<h2>Hardware I've bought for the project</h2>
			<ul>
				<li><strong>M5Stack Cardputer Mesh Kit</strong> — a compact device with a keyboard and screen.</li>
				<li><strong>Seeed XIAO nRF52840 &amp; Wio-SX1262 kit</strong> — a microcontroller and LoRa radio kit.</li>
				<li><strong>2W solar panel, 80 × 180 mm</strong>.</li>
				<li><strong>Adafruit bq25185 USB / DC / solar charger with 5V boost board</strong>.</li>
				<li><strong>2000mAh 3.7V LiPo battery</strong> with a JST-PH connector.</li>
			</ul>
			<p>The panel and charger provide solar charging for the repeater’s battery.</p>
		</section>

		<section class="prose project-details">
			<h2>Find out more</h2>
			<p>
				The <a href="https://github.com/meshcore-dev/MeshCore" target="_blank" rel="noopener noreferrer">official MeshCore repository</a>
				has the firmware, documentation and supported hardware. You can also read about
				<a href="https://meshtastic.org/docs/introduction/" target="_blank" rel="noopener noreferrer">Meshtastic</a>.
			</p>
		</section>

		<div class="project-actions"><a class="btn" href="/contact">Ask me about this project</a><a class="btn btn-outline" href="/selfhosted">Explore my other projects</a></div>
	</div>
</section>

<style>
	.setup-photos { display: grid; gap: 2.5rem; margin-top: 2rem; }
	.setup-photo img { display: block; width: min(100%, 32rem); height: auto; margin-top: 1rem; }
	.setup-photo figcaption { margin: 0; }
	.setup-photo .photo-pending { margin-top: 1rem; color: var(--ink-muted); font-size: 0.9rem; }
	.setup-photo h3 { color: var(--ink); font-size: 1.1rem; line-height: 1.4; }
	.setup-photo figcaption p { margin-top: 0.35rem; font-size: 0.95rem; }
	.setup-photo .photo-credit { display: inline-block; margin-top: 0.5rem; color: var(--ink-muted); font-size: 0.8rem; }
	.mesh-diagram picture, .mesh-diagram img { display: block; width: 100%; }
	.mesh-diagram img { height: auto; }
	figcaption { margin-top: 1rem; color: var(--ink-muted); font-size: 0.9rem; }
	@media (max-width: 40rem) {
		.mesh-diagram picture { max-width: 24rem; margin-inline: auto; }
		.mesh-diagram img { aspect-ratio: 380 / 280; }
	}
</style>
