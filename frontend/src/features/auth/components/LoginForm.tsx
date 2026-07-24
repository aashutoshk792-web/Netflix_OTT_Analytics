import { memo, useCallback, useState } from "react";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    FormControl,
    FormHelperText,
    IconButton,
    InputAdornment,
    InputLabel,
    OutlinedInput,
    Stack,
} from "@mui/material";

import {
    Visibility,
    VisibilityOff,
} from "@mui/icons-material";

import {
    Controller,
    useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    loginSchema,
    type LoginFormData,
} from "../schemas/loginSchema";

import useLogin from "../hooks/useLogin";

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const {
        mutate,
        isPending,
        error,
    } = useLogin();

    const togglePasswordVisibility = useCallback(() => {
        setShowPassword((previous) => !previous);
    }, []);

    const handleLogin = useCallback(
        (data: LoginFormData): void => {
            mutate(data, {
                onSuccess: () => {
                    reset();
                },
            });
        },
        [mutate, reset],
    );

    return (
        <Box
            component="form"
            noValidate
            onSubmit={handleSubmit(handleLogin)}
        >
            <Stack spacing={3}>
                {error && (
                    <Alert severity="error">
                        {error.message}
                    </Alert>
                )}

                <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                        <FormControl
                            fullWidth
                            error={!!errors.email}
                        >
                            <InputLabel htmlFor="email">
                                Email
                            </InputLabel>

                            <OutlinedInput
                                {...field}
                                id="email"
                                type="email"
                                autoComplete="email"
                                label="Email"
                                disabled={isPending}
                                inputProps={{
                                    "aria-label": "Email address",
                                }}
                            />

                            <FormHelperText>
                                {errors.email?.message}
                            </FormHelperText>
                        </FormControl>
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <FormControl
                            fullWidth
                            error={!!errors.password}
                        >
                            <InputLabel htmlFor="password">
                                Password
                            </InputLabel>

                            <OutlinedInput
                                {...field}
                                id="password"
                                label="Password"
                                autoComplete="current-password"
                                disabled={isPending}
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                inputProps={{
                                    "aria-label": "Password",
                                }}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            edge="end"
                                            disabled={isPending}
                                            onClick={
                                                togglePasswordVisibility
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showPassword ? (
                                                <VisibilityOff />
                                            ) : (
                                                <Visibility />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                }
                            />

                            <FormHelperText>
                                {errors.password?.message}
                            </FormHelperText>
                        </FormControl>
                    )}
                />

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={isPending}
                >
                    {isPending ? (
                        <CircularProgress
                            size={22}
                            color="inherit"
                        />
                    ) : (
                        "Sign In"
                    )}
                </Button>
            </Stack>
        </Box>
    );
};

export default memo(LoginForm);