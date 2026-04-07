type DeckTag = {
	id: string;
	name: string;
};

export type MockDeck = {
	id: string;
	title: string;
	deckBGImage: string;
	isFavorite: boolean;
	isPublic: boolean;
	tags: DeckTag[];
	cardsCount: number;
	progress: number;
};

type CoverTheme = {
	label: string;
	start: string;
	end: string;
	accent: string;
	accentSoft: string;
	pattern: "orbit" | "stack" | "wave" | "grid" | "beam";
};

const coverThemes: CoverTheme[] = [
	{
		label: "Frontend",
		start: "#1D4ED8",
		end: "#06B6D4",
		accent: "#F8FAFC",
		accentSoft: "#BFDBFE",
		pattern: "orbit",
	},
	{
		label: "UX",
		start: "#D946EF",
		end: "#F97316",
		accent: "#FFF7ED",
		accentSoft: "#F5D0FE",
		pattern: "stack",
	},
	{
		label: "Data",
		start: "#0F766E",
		end: "#34D399",
		accent: "#ECFDF5",
		accentSoft: "#A7F3D0",
		pattern: "wave",
	},
	{
		label: "Growth",
		start: "#7C3AED",
		end: "#EC4899",
		accent: "#FDF4FF",
		accentSoft: "#DDD6FE",
		pattern: "grid",
	},
	{
		label: "Product",
		start: "#EA580C",
		end: "#FACC15",
		accent: "#FFFBEB",
		accentSoft: "#FED7AA",
		pattern: "beam",
	},
	{
		label: "Mobile",
		start: "#0F172A",
		end: "#334155",
		accent: "#E2E8F0",
		accentSoft: "#94A3B8",
		pattern: "orbit",
	},
	{
		label: "Design",
		start: "#BE123C",
		end: "#FB7185",
		accent: "#FFF1F2",
		accentSoft: "#FDA4AF",
		pattern: "stack",
	},
	{
		label: "AI",
		start: "#4338CA",
		end: "#22C55E",
		accent: "#F5F3FF",
		accentSoft: "#A5B4FC",
		pattern: "wave",
	},
	{
		label: "Finance",
		start: "#1F2937",
		end: "#10B981",
		accent: "#F0FDF4",
		accentSoft: "#6EE7B7",
		pattern: "grid",
	},
	{
		label: "Ops",
		start: "#0369A1",
		end: "#38BDF8",
		accent: "#F0F9FF",
		accentSoft: "#BAE6FD",
		pattern: "beam",
	},
	{
		label: "History",
		start: "#854D0E",
		end: "#D97706",
		accent: "#FFFBEB",
		accentSoft: "#FCD34D",
		pattern: "orbit",
	},
	{
		label: "Science",
		start: "#166534",
		end: "#84CC16",
		accent: "#F7FEE7",
		accentSoft: "#BEF264",
		pattern: "stack",
	},
	{
		label: "Language",
		start: "#9F1239",
		end: "#FB7185",
		accent: "#FFF1F2",
		accentSoft: "#FDA4AF",
		pattern: "wave",
	},
	{
		label: "Security",
		start: "#111827",
		end: "#4B5563",
		accent: "#F9FAFB",
		accentSoft: "#D1D5DB",
		pattern: "grid",
	},
	{
		label: "Career",
		start: "#4C1D95",
		end: "#8B5CF6",
		accent: "#F5F3FF",
		accentSoft: "#C4B5FD",
		pattern: "beam",
	},
	{
		label: "Marketing",
		start: "#A16207",
		end: "#F59E0B",
		accent: "#FFFBEB",
		accentSoft: "#FCD34D",
		pattern: "orbit",
	},
	{
		label: "Cloud",
		start: "#1E3A8A",
		end: "#60A5FA",
		accent: "#EFF6FF",
		accentSoft: "#93C5FD",
		pattern: "stack",
	},
	{
		label: "Wellness",
		start: "#065F46",
		end: "#2DD4BF",
		accent: "#F0FDFA",
		accentSoft: "#99F6E4",
		pattern: "wave",
	},
	{
		label: "Writing",
		start: "#7F1D1D",
		end: "#F87171",
		accent: "#FEF2F2",
		accentSoft: "#FCA5A5",
		pattern: "grid",
	},
	{
		label: "Strategy",
		start: "#312E81",
		end: "#818CF8",
		accent: "#EEF2FF",
		accentSoft: "#C7D2FE",
		pattern: "beam",
	},
];

const escapeSvg = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");

const svgToDataUri = (svg: string) =>
	`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const renderPattern = (theme: CoverTheme) => {
	switch (theme.pattern) {
		case "orbit":
			return `
				<circle cx="1000" cy="110" r="160" fill="${theme.accentSoft}" opacity="0.22" />
				<circle cx="955" cy="140" r="108" fill="none" stroke="${theme.accent}" stroke-width="3" opacity="0.48" />
				<circle cx="185" cy="540" r="220" fill="${theme.accentSoft}" opacity="0.18" />
			`;
		case "stack":
			return `
				<rect x="740" y="88" width="290" height="132" rx="28" fill="${theme.accent}" opacity="0.16" />
				<rect x="810" y="156" width="250" height="132" rx="28" fill="${theme.accent}" opacity="0.26" />
				<rect x="880" y="224" width="210" height="132" rx="28" fill="${theme.accent}" opacity="0.38" />
			`;
		case "wave":
			return `
				<path d="M0 470 C140 400 250 560 390 500 S650 420 790 485 S1040 585 1200 500 V675 H0 Z" fill="${theme.accentSoft}" opacity="0.24" />
				<path d="M0 540 C120 490 260 630 390 570 S640 480 805 545 S1040 645 1200 575 V675 H0 Z" fill="${theme.accent}" opacity="0.14" />
			`;
		case "grid":
			return `
				<g stroke="${theme.accent}" stroke-width="1" opacity="0.2">
					<path d="M700 0 V675" />
					<path d="M800 0 V675" />
					<path d="M900 0 V675" />
					<path d="M1000 0 V675" />
					<path d="M1100 0 V675" />
					<path d="M650 120 H1200" />
					<path d="M650 240 H1200" />
					<path d="M650 360 H1200" />
					<path d="M650 480 H1200" />
					<path d="M650 600 H1200" />
				</g>
				<rect x="760" y="140" width="220" height="220" rx="40" fill="${theme.accentSoft}" opacity="0.18" />
			`;
		case "beam":
			return `
				<path d="M785 -70 L945 -70 L640 745 L480 745 Z" fill="${theme.accent}" opacity="0.12" />
				<path d="M975 -70 L1070 -70 L790 745 L695 745 Z" fill="${theme.accent}" opacity="0.26" />
				<circle cx="960" cy="500" r="82" fill="${theme.accentSoft}" opacity="0.26" />
			`;
	}
};

const createDeckCover = (title: string, theme: CoverTheme) => {
	const safeTitle = escapeSvg(title);
	const safeLabel = escapeSvg(theme.label.toUpperCase());
	const svg = `
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
			<defs>
				<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="${theme.start}" />
					<stop offset="100%" stop-color="${theme.end}" />
				</linearGradient>
			</defs>
			<rect width="1200" height="675" rx="44" fill="url(#bg)" />
			<rect x="44" y="44" width="1112" height="587" rx="36" fill="rgba(15,23,42,0.14)" />
			${renderPattern(theme)}
			<rect x="76" y="84" width="182" height="46" rx="23" fill="${theme.accent}" opacity="0.22" />
			<text x="108" y="114" fill="${theme.accent}" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="2">${safeLabel}</text>
			<text x="76" y="424" fill="${theme.accent}" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700">${safeTitle}</text>
			<text x="76" y="478" fill="${theme.accent}" font-family="Arial, Helvetica, sans-serif" font-size="24" opacity="0.8">Curated study set</text>
		</svg>
	`;

	return svgToDataUri(svg);
};

export const decks: MockDeck[] = [
	{
		id: "deck-01",
		title: "React Patterns",
		deckBGImage: createDeckCover("React Patterns", coverThemes[0]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d1-t1", name: "React" },
			{ id: "d1-t2", name: "Architecture" },
		],
		cardsCount: 84,
		progress: 92,
	},
	{
		id: "deck-02",
		title: "UX Research Basics",
		deckBGImage: createDeckCover("UX Research Basics", coverThemes[1]),
		isFavorite: false,
		isPublic: false,
		tags: [
			{ id: "d2-t1", name: "UX" },
			{ id: "d2-t2", name: "Research" },
		],
		cardsCount: 48,
		progress: 61,
	},
	{
		id: "deck-03",
		title: "SQL Analytics",
		deckBGImage: createDeckCover("SQL Analytics", coverThemes[2]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d3-t1", name: "SQL" },
			{ id: "d3-t2", name: "Data" },
		],
		cardsCount: 67,
		progress: 74,
	},
	{
		id: "deck-04",
		title: "Growth Loops",
		deckBGImage: createDeckCover("Growth Loops", coverThemes[3]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d4-t1", name: "Growth" },
			{ id: "d4-t2", name: "Funnels" },
		],
		cardsCount: 39,
		progress: 58,
	},
	{
		id: "deck-05",
		title: "Product Discovery",
		deckBGImage: createDeckCover("Product Discovery", coverThemes[4]),
		isFavorite: true,
		isPublic: false,
		tags: [
			{ id: "d5-t1", name: "Product" },
			{ id: "d5-t2", name: "Interviews" },
		],
		cardsCount: 53,
		progress: 83,
	},
	{
		id: "deck-06",
		title: "Swift UI Notes",
		deckBGImage: createDeckCover("Swift UI Notes", coverThemes[5]),
		isFavorite: false,
		isPublic: false,
		tags: [
			{ id: "d6-t1", name: "iOS" },
			{ id: "d6-t2", name: "Swift" },
		],
		cardsCount: 71,
		progress: 46,
	},
	{
		id: "deck-07",
		title: "Design Systems",
		deckBGImage: createDeckCover("Design Systems", coverThemes[6]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d7-t1", name: "Design" },
			{ id: "d7-t2", name: "Tokens" },
		],
		cardsCount: 95,
		progress: 88,
	},
	{
		id: "deck-08",
		title: "LLM Prompting",
		deckBGImage: createDeckCover("LLM Prompting", coverThemes[7]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d8-t1", name: "AI" },
			{ id: "d8-t2", name: "Prompts" },
		],
		cardsCount: 58,
		progress: 69,
	},
	{
		id: "deck-09",
		title: "Finance Models",
		deckBGImage: createDeckCover("Finance Models", coverThemes[8]),
		isFavorite: false,
		isPublic: false,
		tags: [
			{ id: "d9-t1", name: "Finance" },
			{ id: "d9-t2", name: "Excel" },
		],
		cardsCount: 76,
		progress: 51,
	},
	{
		id: "deck-10",
		title: "SRE Runbooks",
		deckBGImage: createDeckCover("SRE Runbooks", coverThemes[9]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d10-t1", name: "Ops" },
			{ id: "d10-t2", name: "Reliability" },
		],
		cardsCount: 44,
		progress: 77,
	},
	{
		id: "deck-11",
		title: "World History",
		deckBGImage: createDeckCover("World History", coverThemes[10]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d11-t1", name: "History" },
			{ id: "d11-t2", name: "Civilizations" },
		],
		cardsCount: 112,
		progress: 66,
	},
	{
		id: "deck-12",
		title: "Biology Essentials",
		deckBGImage: createDeckCover("Biology Essentials", coverThemes[11]),
		isFavorite: true,
		isPublic: false,
		tags: [
			{ id: "d12-t1", name: "Science" },
			{ id: "d12-t2", name: "Biology" },
		],
		cardsCount: 87,
		progress: 81,
	},
	{
		id: "deck-13",
		title: "Spanish Verbs",
		deckBGImage: createDeckCover("Spanish Verbs", coverThemes[12]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d13-t1", name: "Spanish" },
			{ id: "d13-t2", name: "Grammar" },
		],
		cardsCount: 63,
		progress: 73,
	},
	{
		id: "deck-14",
		title: "Threat Modeling",
		deckBGImage: createDeckCover("Threat Modeling", coverThemes[13]),
		isFavorite: true,
		isPublic: false,
		tags: [
			{ id: "d14-t1", name: "Security" },
			{ id: "d14-t2", name: "Risk" },
		],
		cardsCount: 52,
		progress: 64,
	},
	{
		id: "deck-15",
		title: "Career Stories",
		deckBGImage: createDeckCover("Career Stories", coverThemes[14]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d15-t1", name: "Career" },
			{ id: "d15-t2", name: "Interviews" },
		],
		cardsCount: 33,
		progress: 57,
	},
	{
		id: "deck-16",
		title: "Marketing Hooks",
		deckBGImage: createDeckCover("Marketing Hooks", coverThemes[15]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d16-t1", name: "Marketing" },
			{ id: "d16-t2", name: "Copy" },
		],
		cardsCount: 41,
		progress: 79,
	},
	{
		id: "deck-17",
		title: "Cloud Native",
		deckBGImage: createDeckCover("Cloud Native", coverThemes[16]),
		isFavorite: false,
		isPublic: false,
		tags: [
			{ id: "d17-t1", name: "Cloud" },
			{ id: "d17-t2", name: "Kubernetes" },
		],
		cardsCount: 68,
		progress: 62,
	},
	{
		id: "deck-18",
		title: "Mindful Habits",
		deckBGImage: createDeckCover("Mindful Habits", coverThemes[17]),
		isFavorite: true,
		isPublic: false,
		tags: [
			{ id: "d18-t1", name: "Wellness" },
			{ id: "d18-t2", name: "Habits" },
		],
		cardsCount: 29,
		progress: 85,
	},
	{
		id: "deck-19",
		title: "Creative Writing",
		deckBGImage: createDeckCover("Creative Writing", coverThemes[18]),
		isFavorite: false,
		isPublic: true,
		tags: [
			{ id: "d19-t1", name: "Writing" },
			{ id: "d19-t2", name: "Storytelling" },
		],
		cardsCount: 57,
		progress: 54,
	},
	{
		id: "deck-20",
		title: "Strategy Maps",
		deckBGImage: createDeckCover("Strategy Maps", coverThemes[19]),
		isFavorite: true,
		isPublic: true,
		tags: [
			{ id: "d20-t1", name: "Strategy" },
			{ id: "d20-t2", name: "Planning" },
		],
		cardsCount: 46,
		progress: 71,
	},
];
