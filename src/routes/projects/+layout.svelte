<script>
	import './project.css';
	let { children } = $props();
</script>

<div class="project-breadcrumb">
	<a href="/selfhosted"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6l-6 6 6 6" /></svg>All projects</a>
</div>
{@render children()}
