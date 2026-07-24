import type { Components, Theme } from "@mui/material/styles";

export const components: Components<Omit<Theme, "components">> = {
    MuiCssBaseline: {
        styleOverrides: {
            html: {
                scrollBehavior: "smooth",
            },

            body: {
                margin: 0,
                padding: 0,
                minHeight: "100vh",
            },

            "*": {
                boxSizing: "border-box",
            },

            "*::-webkit-scrollbar": {
                width: 8,
                height: 8,
            },

            "*::-webkit-scrollbar-thumb": {
                backgroundColor: "#3F3F46",
                borderRadius: 8,
            },
        },
    },

    MuiPaper: {
        defaultProps: {
            elevation: 0,
        },

        styleOverrides: {
            root: {
                borderRadius: 12,
            },
        },
    },

    MuiCard: {
        defaultProps: {
            elevation: 0,
        },

        styleOverrides: {
            root: {
                borderRadius: 16,
            },
        },
    },

    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },

        styleOverrides: {
            root: {
                borderRadius: 10,
                minHeight: 42,
                fontWeight: 600,
                textTransform: "none",
            },

            contained: {
                boxShadow: "none",
            },
        },
    },

    MuiAppBar: {
        defaultProps: {
            elevation: 0,
            color: "transparent",
        },

        styleOverrides: {
            root: {
                backdropFilter: "blur(16px)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
            },
        },
    },

    MuiDrawer: {
        styleOverrides: {
            paper: {
                borderRight: "1px solid rgba(255,255,255,0.08)",
            },
        },
    },

    MuiDivider: {
        styleOverrides: {
            root: {
                borderColor: "rgba(255,255,255,0.08)",
            },
        },
    },

    MuiChip: {
        styleOverrides: {
            root: {
                borderRadius: 8,
                fontWeight: 600,
            },
        },
    },

    MuiListItemButton: {
        styleOverrides: {
            root: {
                borderRadius: 10,

                "&.Mui-selected": {
                    fontWeight: 600,
                },
            },
        },
    },

    MuiTextField: {
        defaultProps: {
            variant: "outlined",
            fullWidth: true,
        },
    },

    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                borderRadius: 10,
            },
        },
    },

    MuiDialog: {
        styleOverrides: {
            paper: {
                borderRadius: 16,
            },
        },
    },

    MuiTooltip: {
        styleOverrides: {
            tooltip: {
                borderRadius: 8,
                fontSize: "0.75rem",
            },
        },
    },

    MuiTableCell: {
        styleOverrides: {
            root: {
                borderBottom: "1px solid rgba(255,255,255,0.08)",
            },

            head: {
                fontWeight: 700,
            },
        },
    },
};