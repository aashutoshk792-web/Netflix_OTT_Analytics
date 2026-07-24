export type ThemeMode =
    | "light"
    | "dark";

export type ThemeColor =
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "info";

export interface ThemePalette {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    info: string;

    background: string;
    surface: string;

    text: string;
    textSecondary: string;

    divider: string;
}

export interface ThemeTypography {
    fontFamily: string;

    fontSize: number;

    fontWeightLight: number;
    fontWeightRegular: number;
    fontWeightMedium: number;
    fontWeightBold: number;
}

export interface ThemeSpacing {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
}

export interface ThemeShape {
    borderRadius: number;
}

export interface ThemeConfig {
    mode: ThemeMode;

    palette: ThemePalette;

    typography: ThemeTypography;

    spacing: ThemeSpacing;

    shape: ThemeShape;
}