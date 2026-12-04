<script>
	import dashboard from '$lib/assets/ha/dashboard.png';
	import overview from '$lib/assets/ha/overview.png';
	import travel from '$lib/assets/ha/travel.png';
</script>

<section class="page">
	<div class="shell stack">
		<header>
			<h1 class="page-title">Home Assistant</h1>
			<p class="page-lede">A Docker-based smart home, built around practical automations and making everyday controls easier for the whole house.</p>
		</header>

		<figure class="project-preview">
			<img src={dashboard} alt="The main dashboard for my Home Assistant server" />
			<figcaption>The main dashboard bringing my smart home controls together.</figcaption>
		</figure>

		<section class="prose project-details">
			<h2>Rebuilding around Docker</h2>
			<p>I rebuilt my smart home setup around Home Assistant running in Docker so it properly fits into my home lab and gives me more flexibility than using a standalone install. This time, I focused on making something that actually works for everyone in the house, not just me.</p>
		</section>

		<section class="prose project-details">
			<h2>Starting with everyday controls</h2>
			<p>I started with simple wins like lighting using TP-Link Tapo smart plugs, then expanded into things like integrating the TV with Wake-on-LAN and adding remote-style controls, as well as connecting my Sonos speakers for basic playback. It all worked well, but I started to notice the small annoyances, like setup friction and reliability, that made the system feel less seamless than I wanted.</p>
		</section>

		<section class="prose project-details">
			<h2>Moving to Zigbee</h2>
			<p>To improve that, I began moving over to Zigbee devices, starting with a Sonoff Zigbee dongle and motion sensors to create automations like hallway lights that turn on at night and switch off automatically.</p>
		</section>

		<div class="project-gallery">
			<figure><img src={overview} alt="Home Assistant overview showing household status" loading="lazy" /><figcaption>Household status at a glance.</figcaption></figure>
			<figure><img src={travel} alt="Home Assistant travel dashboard showing commute times" loading="lazy" /><figcaption>Travel times to nearby destinations.</figcaption></figure>
		</div>

		<section class="prose project-details">
			<h2>Raspberry Pi touchscreen</h2>
			<p>I also added a dedicated touchscreen panel powered by a Raspberry Pi 4, which completely changed how the system is used. Instead of relying on phones, everything is just there: simple, fast, and accessible. That shift made the biggest difference, turning the setup from something I built for myself into something the whole house can actually use.</p>
		</section>

		<div class="project-actions"><a class="btn" href="/contact">Ask me about this project</a><a class="btn btn-outline" href="/selfhosted">Explore my other projects</a></div>
	</div>
</section>
