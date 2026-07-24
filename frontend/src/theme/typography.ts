export const typography = {
fontFamily: [
        "Inter",
        "Roboto",
        "Helvetica",
        "Arial",
        "sans-serif",
    ].join(","),

    htmlFontSize: 16,

    fontSize: 14,

    fontWeightLight: 300,

    fontWeightRegular: 400,

    fontWeightMedium: 500,

    fontWeightBold: 700,

    h1: {
        fontWeight: 700,
        fontSize: "clamp(2.75rem,5vw,4rem)",
        lineHeight: 1.1,
        letterSpacing: "-0.04em",
    },

    h2: {
        fontWeight: 700,
        fontSize: "clamp(2.25rem,4vw,3.25rem)",
        lineHeight: 1.15,
        letterSpacing: "-0.03em",
    },

    h3: {
        fontWeight: 700,
        fontSize: "clamp(1.9rem,3vw,2.5rem)",
        lineHeight: 1.2,
    },

    h4: {
        fontWeight: 700,
        fontSize: "clamp(1.6rem,2.5vw,2rem)",
        lineHeight: 1.3,
    },

    h5: {
        fontWeight: 700,
        fontSize: "1.5rem",
        lineHeight: 1.35,
    },

    h6: {
        fontWeight: 600,
        fontSize: "1.25rem",
        lineHeight: 1.4,
    },

    subtitle1: {
        fontWeight: 500,
        fontSize: "1rem",
        lineHeight: 1.6,
    },

    subtitle2: {
        fontWeight: 500,
        fontSize: "0.875rem",
        lineHeight: 1.6,
    },

    body1: {
        fontWeight: 400,
        fontSize: "1rem",
        lineHeight: 1.75,
    },

    body2: {
        fontWeight: 400,
        fontSize: "0.875rem",
        lineHeight: 1.7,
    },

    button: {
        fontWeight: 600,
        fontSize: "0.95rem",
        lineHeight: 1.4,
        textTransform: "none",
        letterSpacing: "0.02em",
    },

    caption: {
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 1.4,
    },

    overline: {
        fontWeight: 600,
        fontSize: "0.75rem",
        lineHeight: 1.5,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
    },
};