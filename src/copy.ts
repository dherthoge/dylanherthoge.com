// Every word on the home page, in one place, so each design shares the same copy.
// Strings marked html may hold a link; render them with set:html.

export const ROLE = 'Senior IT Software Engineer';
export const EMPLOYER = 'Tire Rack';
export const EMPLOYER_URL = 'https://www.tirerack.com';
export const LOCATION = 'Mishawaka, IN';
export const EMAIL = 'dylanherthoge@outlook.com';
export const GITHUB = 'https://github.com/dherthoge';
export const LINKEDIN = 'https://www.linkedin.com/in/dylanherthoge';

export const LEDE =
	'I build customer-facing AI products, and the evals, review steps, and agent tooling that keep them honest.';

export const CURRENT = {
	title: 'AI shopping assistant at Tire Rack',
	body:
		'A conversational shopping assistant on the main retail site. Customers describe what they actually need, like a quiet highway tire for a long commute or something that keeps them on the road and out of a tree lawn in the winter, and get a real recommendation instead of decoding treadwear grades and speed ratings. It now answers questions about the page you are on, looks up orders, and hands off to a live rep. I lead the technical work on it. It handled about 46,000 chats in November 2026, up from about 6,000 in September. It launched to customers in February 2026 and to the whole site in October 2026, with more than 55 production releases since launch.',
	tryIt: 'Try it: open any tire page on tirerack.com and click Live Chat on the right edge.',
	// html: same words, with tirerack.com linked to the home page.
	tryItHtml:
		'Try it: open any tire page on <a href="https://www.tirerack.com" rel="noopener">tirerack.com</a> and click Live Chat on the right edge.',
};

export type Item = { title: string; titleHref?: string; body: string };

export const ALSO_BUILDING: Item[] = [
	{
		title: 'AI quality checks',
		body: 'Built a quality process for the AI assistant: about 450 automated test cases across 8 areas must pass before anything merges, and about 1,000 feedback items from about 20 testers, customers, and automated checks have gone through one review queue.',
	},
	{
		title: 'Agents that ship real work',
		body: 'Built an AI-assisted workflow for my own engineering (Claude Code agents that take tickets to pull requests, with review before merge and cost tracking on every run) and share it with my team. My merged pull requests went from about 35 a month to about 200 a month.',
	},
	{
		title: 'Running it in production',
		body: 'Lead the AI assistant\'s reliability work on AWS, including tested failover to a backup region and alerts that keep paging on-call until someone responds.',
	},
];

export const ON_THE_SIDE: Item[] = [
	{
		title: 'Round the Bend',
		titleHref: 'https://roundthebendnowandthen.com',
		body: "I built and run the website and online store for my dad's local-history show. Shoppers check out with Square; my family manages products, stock, and shipping labels from an admin I built on Firebase.",
	},
];

// One agent system, used at work and on my own projects. The belief leads; the
// measured line stays word for word.
export const AGENTS = {
	label: 'How I work',
	belief: 'I believe work now gets done through your AI assistant. Every task goes through it.',
	beliefShort: 'Every task goes through your AI assistant.',
	how: 'So my engineering work, at my job and on my own projects, runs through one agent system. A ticket goes in. An orchestrator hands it to parallel AI workers, every change gets an independent review before it merges, and a hard spend limit and cost tracking cover every run. Nothing gets built without my go-ahead, and the decisions only I can make come back to me.',
	measured: 'I built it for my own engineering, and I share it with my team. My merged pull requests went from about 35 a month to about 200 a month.',
	steps: [
		{ name: 'Ticket in', text: 'A plain description of the work, with checks a machine can run.' },
		{ name: 'My go-ahead', text: 'Nothing is built until I approve it.' },
		{ name: 'Orchestrator', text: 'Splits the work and hands it to workers.' },
		{ name: 'Parallel workers', text: 'AI workers build at the same time, each on its own copy.' },
		{ name: 'Independent review', text: 'A separate reviewer checks every change before it merges.' },
		{ name: 'Merge', text: 'Only reviewed work lands.' },
	],
	contexts: [
		{ name: 'At work', text: 'I use it for my engineering every day.' },
		{ name: 'On my own projects', text: 'The same system builds my side projects.' },
	],
};

// "Build something with me": what I build, one example, one way to reach me.
export const BUILD = {
	label: 'Build something with me',
	title: 'Need something built?',
	pitch: 'I build websites, integrations, and processes for small businesses and people with a project in mind.',
	hero: 'I also build websites, integrations, and processes for people who need them.',
	kinds: [
		{ name: 'Websites', text: 'A fast site that is easy to update and is yours.' },
		{ name: 'Integrations', text: 'Connect the tools you already use, like a store, a payment system, and a spreadsheet.' },
		{ name: 'Processes', text: 'Turn a task you repeat by hand into one a tool handles for you, with AI where it helps.' },
	],
	exampleTitle: 'Round the Bend',
	exampleHref: 'https://roundthebendnowandthen.com',
	example: "the website and online store for my dad's local-history show. Shoppers check out with Square; my family manages products, stock, and shipping labels from a dashboard I built.",
	howLink: 'I build with the same agent system I use for all my engineering.',
	cta: 'Email me about what you need',
	mailSubject: 'Something to build',
};

// Option D: three proof items for the first screen. Each result line uses only
// measured figures; where no figure exists, the line reads whole without one.
export type Proof = { title: string; result: string; href?: string };

export const PROOF: Proof[] = [
	{
		title: 'AI shopping assistant at Tire Rack',
		result: 'I led the technical build. It handled about 46,000 chats in November 2026, up from about 6,000 in September. It launched to customers in February 2026 and to the whole site in October 2026, with more than 55 production releases since launch.',
		href: '#assistant',
	},
	{
		title: 'AI review summarization',
		result: 'Architected and deployed AI summaries of customer product reviews on the Tire Rack site.',
	},
	{
		title: 'Agents that ship real work',
		result: 'Claude Code agents take my tickets to pull requests, with review before merge and cost tracking on every run. I built it for my own engineering and share it with my team. My merged pull requests went from about 35 a month to about 200.',
		href: '#agents',
	},
];
