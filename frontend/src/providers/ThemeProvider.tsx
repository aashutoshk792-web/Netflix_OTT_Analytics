import { memo } from "react";
import type { PropsWithChildren } from "react";

import {
    CssBaseline,
    StyledEngineProvider,
    ThemeProvider as MuiThemeProvider,
} from "@mui/material";

import { theme } from "../theme";

type ThemeProviderProps = PropsWithChildren;

const ThemeProvider = ({
    children,
}: ThemeProviderProps) => {
    return (
        <StyledEngineProvider injectFirst>
            <MuiThemeProvider theme={theme}>
                <CssBaseline enableColorScheme />

                {children}
            </MuiThemeProvider>
        </StyledEngineProvider>
    );
};

ThemeProvider.displayName = "ThemeProvider";

export default memo(ThemeProvider);