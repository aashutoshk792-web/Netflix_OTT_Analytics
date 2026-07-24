import { memo } from "react";

import {
    Box,
    Container,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import type { PropsWithChildren } from "react";

export interface PageContainerProps
    extends PropsWithChildren {
    maxWidth?:
        | "xs"
        | "sm"
        | "md"
        | "lg"
        | "xl";

    disableGutters?: boolean;

    fullHeight?: boolean;

    spacing?: number;

    backgroundColor?: string;
}

const PageContainer = ({
    children,
    maxWidth = "xl",
    disableGutters = false,
    fullHeight = false,
    spacing = 3,
    backgroundColor = "transparent",
}: PageContainerProps) => {
    const theme = useTheme();

    const isDesktop = useMediaQuery(
        theme.breakpoints.up("lg"),
    );

    return (
        <Container
            component="section"
            maxWidth={maxWidth}
            disableGutters={disableGutters}
            sx={{
                py: isDesktop ? 4 : 3,
                px: isDesktop ? 4 : 2,
            }}
        >
            <Box
                sx={{
                    display: "flex",

                    flexDirection: "column",

                    gap: spacing,

                    width: "100%",

                    minHeight: fullHeight
                        ? "100%"
                        : "auto",

                    backgroundColor,

                    borderRadius: 2,

                    transition:
                        theme.transitions.create(
                            [
                                "background-color",
                                "padding",
                            ],
                            {
                                duration:
                                    theme.transitions.duration.standard,
                            },
                        ),
                }}
            >
                {children}
            </Box>
        </Container>
    );
};

PageContainer.displayName = "PageContainer";

export default memo(PageContainer);