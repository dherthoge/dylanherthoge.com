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
		'A conversational shopping assistant on the main retail site. Customers describe what they actually need, like a quiet highway tire for a long commute or something that keeps them on the road and out of a tree lawn in the winter, and get a real recommendation instead of decoding treadwear grades and speed ratings. It now answers questions about the page you are on, looks up orders, and hands off to a live rep. I lead the technical work on it. It handled about 40,000 customer chats through November 2026. It launched to customers in February 2026 and to the whole site in October 2026. It has had more than 55 production releases since launch.',
	tryIt: 'Try it: open any tire page on tirerack.com and click Live Chat on the right edge.',
	// html: same words, with tirerack.com linked to the home page.
	tryItHtml:
		'Try it: open any tire page on <a href="https://www.tirerack.com" rel="noopener">tirerack.com</a> and click Live Chat on the right edge.',
};

export type Item = { title: string; titleHref?: string; body: string; links?: { label: string; href: string }[] };

export const ALSO_BUILDING: Item[] = [
	{
		title: 'AI quality checks',
		body: 'Built a quality process for the AI assistant: about 450 automated test cases across 8 areas must pass before anything merges, and about 1,000 feedback items from about 20 testers, customers, and automated checks have gone through one review queue.',
	},
	{
		title: 'Agents that ship real work',
		body: 'Built an AI-assisted workflow for my own engineering and share it with my team. Claude Code agents take tickets to pull requests. Every change gets a review before merge. Every run tracks its cost. My merged pull requests went from about 35 a month to about 200 a month.',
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
		body: "I built and run the website and online store for my dad's local-history show. It runs end to end: online checkout, stock that stays in sync, and shipping labels. My family runs the store from an admin I built for them.",
	},
	{
		title: '8BitDo controllers on the Wii',
		titleHref: 'https://github.com/dherthoge/snes9xgx/tree/8bitdo-2c',
		body: 'I patched two Wii emulators so an 8BitDo Ultimate 2C works over its USB dongle. Snes9x GX already read one Xbox 360 pad. I added the 8BitDo and let up to four pads play at once. FCE Ultra GX read no USB pads. I ported the same driver to it. Both patches are open on GitHub.',
		links: [
			{ label: 'Snes9x GX patch', href: 'https://github.com/dherthoge/snes9xgx/tree/8bitdo-2c' },
			{ label: 'FCE Ultra GX patch', href: 'https://github.com/dherthoge/fceugx/tree/8bitdo-2c' },
		],
	},
];

// One agent system, used at work and on my own projects. The belief leads; the
// measured line stays word for word.
export const AGENTS = {
	label: 'How I work',
	belief: 'I believe work now gets done through your AI assistant. Every task goes through it.',
	how: 'I work this way every day at my job and on my own projects. Everything else feeds into it too: notifications, meeting notes, email, and messages. Anything sensitive stays out. I hand a ticket to an orchestrator. It splits the work across parallel AI workers. Each change gets an independent review before it merges. Every run has a spend limit and a cost record. I approve what gets built. Anything that needs my judgment comes back to me.',
	measured: 'I built it for my own engineering and share it with my team. My merged pull requests went from about 35 a month to about 200 a month.',
};

// "Build something with me": what I build, one example, one way to reach me.
export const BUILD = {
	label: 'Build something with me',
	title: 'Need something built?',
	pitch: 'I build websites, integrations, and processes for small businesses and people with a project in mind.',
	kinds: [
		{ name: 'Websites', text: 'A fast site that is easy to update and is yours.' },
		{ name: 'Integrations', text: 'Connect the tools you already use, like a store, a payment system, and a spreadsheet.' },
		{ name: 'Processes', text: 'Turn a task you repeat by hand into one a tool handles for you. I add AI where it helps.' },
	],
	exampleTitle: 'Round the Bend',
	exampleHref: 'https://roundthebendnowandthen.com',
	example: "the website and online store for my dad's local-history show. It runs end to end: online checkout, stock that stays in sync, and shipping labels. My family runs the store from an admin I built for them.",
	cta: 'Email me about what you need',
	mailSubject: 'Something to build',
};

// Option D: three proof items for the first screen. Each result line uses only
// measured figures; where no figure exists, the line reads whole without one.
export type Proof = { title: string; result: string; href?: string };

export const PROOF: Proof[] = [
	{
		title: 'AI shopping assistant at Tire Rack',
		result: 'I led the technical build. It handled about 40,000 customer chats through November 2026. It launched to customers in February 2026 and to the whole site in October 2026. It has had more than 55 production releases since launch.',
		href: '#assistant',
	},
	{
		title: 'AI review summarization',
		result: 'Architected and deployed AI summaries of customer product reviews on the Tire Rack site.',
	},
	{
		title: 'Agents that ship real work',
		result: 'Claude Code agents take my tickets to pull requests. Each change gets a review before merge. Every run tracks its cost. I built it for my own engineering and share it with my team. My merged pull requests went from about 35 a month to about 200.',
		href: '#agents',
	},
];
