import type { PaletteOptions } from "@mui/material/styles";

export const palette: PaletteOptions = {
    mode: "dark",

    primary: {
        main: "#E50914",
        light: "#FF4D4F",
        dark: "#B20710",
        contrastText: "#FFFFFF",
    },

    secondary: {
        main: "#564DFF",
        light: "#7B74FF",
        dark: "#3F38D1",
        contrastText: "#FFFFFF",
    },

    error: {
        main: "#EF4444",
        light: "#F87171",
        dark: "#B91C1C",
        contrastText: "#FFFFFF",
    },

    warning: {
        main: "#F59E0B",
        light: "#FBBF24",
        dark: "#B45309",
        contrastText: "#111827",
    },

    info: {
        main: "#3B82F6",
        light: "#60A5FA",
        dark: "#1D4ED8",
        contrastText: "#FFFFFF",
    },

    success: {
        main: "#22C55E",
        light: "#4ADE80",
        dark: "#15803D",
        contrastText: "#FFFFFF",
    },

    background: {
        default: "#0F1117",
        paper: "#181C24",
    },

    text: {
        primary: "#FFFFFF",
        secondary: "#A1A1AA",
        disabled: "#71717A",
    },

    divider: "#2B2F3A",

    grey: {
        50: "#FAFAFA",
        100: "#F4F4F5",
        200: "#E4E4E7",
        300: "#D4D4D8",
        400: "#A1A1AA",
        500: "#71717A",
        600: "#52525B",
        700: "#3F3F46",
        800: "#27272A",
        900: "#18181B",
    },

    action: {
        active: "#FFFFFF",
        hover: "rgba(255,255,255,0.08)",
        selected: "rgba(229,9,20,0.18)",
        disabled: "rgba(255,255,255,0.30)",
        disabledBackground: "rgba(255,255,255,0.12)",
        focus: "rgba(229,9,20,0.24)",
        hoverOpacity: 0.08,
        selectedOpacity: 0.18,
        disabledOpacity: 0.38,
        focusOpacity: 0.24,
        activatedOpacity: 0.24,
    },
};