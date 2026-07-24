import {
    useEffect,
    useMemo,
    useState,
} from "react";

export interface UseMediaQueryOptions {
    defaultMatches?: boolean;
}

const useMediaQuery = (
    query: string,
    options?: UseMediaQueryOptions,
): boolean => {
    const mediaQuery = useMemo(
        () => window.matchMedia(query),
        [query],
    );

    const [matches, setMatches] =
        useState<boolean>(() =>
            options?.defaultMatches ??
            mediaQuery.matches,
        );

    useEffect(() => {
        const handleChange = (
            event: MediaQueryListEvent,
        ) => {
            setMatches(event.matches);
        };

        mediaQuery.addEventListener(
            "change",
            handleChange,
        );

        return () => {
            mediaQuery.removeEventListener(
                "change",
                handleChange,
            );
        };
    }, [mediaQuery]);

    return matches;
};

export default useMediaQuery;