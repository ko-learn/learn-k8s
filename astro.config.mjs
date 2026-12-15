// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-k8s).
	base: '/learn-k8s',
	integrations: [
		starlight({
			title: 'Learn Kubernetes',
			description: 'Belajar Kubernetes dari nol: pod, deployment, service, ingress, konfigurasi, debugging, scaling, Kustomize, Helm, dan keamanan dasar.',
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			customCss: ['./src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro' },
				head: [{ tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Workload', 'workloads'),
				section('Jaringan', 'networking'),
				section('Konfigurasi', 'configuration'),
				section('Operasional', 'operations'),
				section('Keamanan', 'security'),
			],
		}),
	],
});
