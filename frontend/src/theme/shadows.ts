import type { Shadows } from "@mui/material/styles";

const createShadow = (
    y: number,
    blur: number,
    spread: number,
    opacity: number,
): string =>
    `0px ${y}px ${blur}px ${spread}px rgba(0,0,0,${opacity})`;

export const shadows: Shadows = [
    "none",

    createShadow(1, 2, 0, 0.12),
    createShadow(2, 4, 0, 0.14),
    createShadow(3, 6, 0, 0.15),
    createShadow(4, 8, 0, 0.16),

    createShadow(6, 12, 0, 0.18),
    createShadow(8, 16, 0, 0.20),
    createShadow(10, 20, 0, 0.22),
    createShadow(12, 24, 0, 0.24),

    createShadow(14, 28, 0, 0.26),
    createShadow(16, 32, 0, 0.28),
    createShadow(18, 36, 0, 0.30),
    createShadow(20, 40, 0, 0.32),

    createShadow(22, 44, 0, 0.34),
    createShadow(24, 48, 0, 0.36),
    createShadow(26, 52, 0, 0.38),
    createShadow(28, 56, 0, 0.40),

    createShadow(30, 60, 0, 0.42),
    createShadow(32, 64, 0, 0.44),
    createShadow(34, 68, 0, 0.46),
    createShadow(36, 72, 0, 0.48),

    createShadow(38, 76, 0, 0.50),
    createShadow(40, 80, 0, 0.52),
    createShadow(42, 84, 0, 0.54),
    createShadow(44, 88, 0, 0.56),
];
    