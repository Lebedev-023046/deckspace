import type { CoverTheme } from "./types";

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

const createBaseDeckCover = (theme: CoverTheme, content?: string) => {
	const overlay = content ? `${content}` : "";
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
			${overlay}
		</svg>
	`;

	return svgToDataUri(svg);
};

export const createDeckCoverPreview = (theme: CoverTheme) =>
	createBaseDeckCover(theme);

export const createDeckCover = (title: string, theme: CoverTheme) => {
	const safeTitle = escapeSvg(title);
	return createBaseDeckCover(
		theme,
		`
			<text x="76" y="424" fill="${theme.accent}" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700">${safeTitle}</text>
		`,
	);
};

export const getCoverThemeById = (themes: CoverTheme[], themeId?: string) =>
	themes.find((theme) => theme.id === themeId);
