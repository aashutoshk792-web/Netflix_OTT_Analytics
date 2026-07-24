import {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

export interface UseDebounceOptions {
    delay?: number;
}

const useDebounce = <T>(
    value: T,
    options?: UseDebounceOptions,
): T => {
    const delay = useMemo(
        () => options?.delay ?? 300,
        [options?.delay],
    );

    const [debouncedValue, setDebouncedValue] =
        useState<T>(value);

    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        window.clearTimeout(timerRef.current);

        timerRef.current = window.setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            window.clearTimeout(timerRef.current);
        };
    }, [
        value,
        delay,
    ]);

    return debouncedValue;
};

export default useDebounce;