import { type Theme } from "react-select";

export const applySelectTheme = (theme: Theme) => {
	return {
		...theme,
		borderRadius: 8,
		colors: {
			...theme.colors,
			primary: "var(--ring)",
			primary75: "color-mix(in oklab, var(--ring) 75%, transparent)",
			primary50: "color-mix(in oklab, var(--ring) 50%, transparent)",
			primary25: "var(--accent)",

			// ===== BACKGROUND =====
			neutral0: "var(--popover)",

			// ===== SURFACE LEVELS =====
			neutral5: "var(--muted)",
			neutral10: "var(--border)",

			// ===== BORDER =====
			neutral20: "var(--input)", // default border
			neutral30: "var(--ring)", // hover / focus border

			// ===== MUTED TEXT =====
			neutral40: "var(--muted-foreground)",
			neutral50: "var(--muted-foreground)",

			// ===== TEXT =====
			neutral60: "var(--foreground)",
			neutral70: "var(--foreground)",
			neutral80: "var(--foreground)",
			neutral90: "var(--foreground)",

			// ===== DANGER =====
			danger: "var(--destructive)",
			dangerLight: "color-mix(in oklab, var(--destructive) 20%, transparent)",
		},
	};
};
