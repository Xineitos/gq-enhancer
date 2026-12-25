// Theme preference for users with dark mode access. Stored in a cookie so the server can render
// the chosen theme on first paint.
export const THEME_COOKIE = "theme";
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
/** Browser UI colour (phone address bar) per theme: the top bar's --color-panel in globals.css. */
export const THEME_COLOR = { light: "#ffffff", dark: "#171717" } as const;
