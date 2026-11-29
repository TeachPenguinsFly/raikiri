// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

export default defineConfig({
	site: 'https://teachpenguinsfly.github.io',
	base: '/raikiri',
	integrations: [
		mermaid({
			theme: 'base',
			autoTheme: false,
			mermaidConfig: {
				themeVariables: {
					fontFamily: 'Inter Variable, ui-sans-serif, sans-serif',
					fontSize: '14px',
					background: 'transparent',
					primaryColor: '#18181d',
					primaryTextColor: '#ededf2',
					primaryBorderColor: '#38bdf8',
					secondaryColor: '#18181d',
					tertiaryColor: '#18181d',
					lineColor: '#878793',
					edgeLabelBackground: '#0f0f13',
					actorBkg: '#18181d',
					actorBorder: '#38bdf8',
					actorTextColor: '#ededf2',
					signalColor: '#b3b3bf',
					signalTextColor: '#ededf2',
					noteBkgColor: '#26262e',
					noteTextColor: '#ededf2',
				},
			},
		}),
		starlight({
			title: 'raikiri',
			description: 'Open-source C++ trading framework for crypto venues, centralised and on-chain.',
			logo: {
				light: './src/assets/wordmark-light.svg',
				dark: './src/assets/wordmark-dark.svg',
				replacesTitle: true,
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/TeachPenguinsFly/raikiri' }],
			editLink: { baseUrl: 'https://github.com/TeachPenguinsFly/raikiri/edit/master/site/' },
			customCss: ['@fontsource-variable/inter', '@fontsource-variable/jetbrains-mono', './src/styles/theme.css'],
			lastUpdated: true,
			expressiveCode: { themes: ['github-dark-default', 'github-light-default'] },
			sidebar: [
				{
					label: 'Start',
					items: [
						{ label: 'What raikiri is', slug: 'start/overview' },
						{ label: 'Quickstart', slug: 'start/quickstart' },
						{ label: 'What runs and where', slug: 'start/run-locally' },
						{ label: 'Repository layout', slug: 'start/layout' },
						{ label: 'Technology', slug: 'start/stack' },
					],
				},
				{
					label: 'Concepts',
					items: [
						{ label: 'Architecture', slug: 'concepts/architecture' },
						{ label: 'Shared memory', slug: 'concepts/shared-memory' },
						{ label: 'Life of an order', slug: 'concepts/order-path' },
						{ label: 'Money is an integer', slug: 'concepts/money' },
						{ label: 'Journals and storage', slug: 'concepts/journals' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Write a strategy', slug: 'guides/strategy' },
						{ label: 'Run a gateway', slug: 'guides/gateway' },
						{ label: 'Trade from another machine', slug: 'guides/client-api' },
						{ label: 'Simulate and replay', slug: 'guides/simulation' },
						{ label: 'Rate limits', slug: 'guides/configuration' },
						{ label: 'Add a venue', slug: 'guides/add-venue' },
					],
				},
				{ label: 'Venues', items: [{ label: 'Supported venues', slug: 'venues' }] },
				{
					label: 'Performance',
					items: [
						{ label: 'Benchmarks', slug: 'performance/benchmarks' },
						{ label: 'Compared with others', slug: 'performance/comparison' },
					],
				},
				{
					label: 'raikiri Pro',
					badge: { text: 'private', variant: 'tip' },
					items: [
						{ label: 'Overview', slug: 'pro' },
						{ label: 'Execution and routing', slug: 'pro/execution' },
						{ label: 'RFQ and OTC desk', slug: 'pro/rfq-otc' },
						{ label: 'Treasury and rebalancing', slug: 'pro/treasury' },
						{ label: 'Prediction markets', slug: 'pro/prediction-markets' },
						{ label: 'Strategies and backtesting', slug: 'pro/strategies' },
						{ label: 'Deployment and support', slug: 'pro/deployment' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'HTTP and WebSocket APIs', slug: 'reference/apis' },
						{ label: 'Command line', slug: 'reference/cli' },
						{ label: 'Releases', slug: 'reference/releases' },
						{ label: 'FAQ', slug: 'reference/faq' },
					],
				},
			],
		}),
	],
});
