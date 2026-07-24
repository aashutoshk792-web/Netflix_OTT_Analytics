import { Component, type ErrorInfo, type ReactNode } from "react";
import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    constructor(props: ErrorBoundaryProps) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error("Application Error:", error);
        console.error("Component Stack:", errorInfo.componentStack);

        // Future Integration:
        // Send error to Sentry / Azure Monitor / Datadog / New Relic
    }

    private handleReload = (): void => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <Box
                    sx={{
                        minHeight: "100vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        p: 3,
                        bgcolor: "background.default",
                    }}
                >
                    <Paper
                        elevation={3}
                        sx={{
                            maxWidth: 520,
                            width: "100%",
                            p: 4,
                            borderRadius: 3,
                            textAlign: "center",
                        }}
                    >
                        <Stack spacing={3}>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 700,
                                }}
                        >
                                Something went wrong
                            </Typography>

                            <Typography color="text.secondary">
                                An unexpected error occurred while rendering
                                this page.
                            </Typography>

                            {import.meta.env.DEV && this.state.error && (
                                <Paper
                                    variant="outlined"
                                    sx={{
                                        p: 2,
                                        textAlign: "left",
                                        overflow: "auto",
                                    }}
                                >
                                    <Typography
                                        variant="caption"
                                        component="pre"
                                        sx={{
                                            whiteSpace: "pre-wrap",
                                        }}
                                    >
                                        {this.state.error.stack}
                                    </Typography>
                                </Paper>
                            )}

                            <Button
                                variant="contained"
                                size="large"
                                onClick={this.handleReload}
                            >
                                Reload Application
                            </Button>
                        </Stack>
                    </Paper>
                </Box>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;