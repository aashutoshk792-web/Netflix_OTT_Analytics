import {
    useCallback,
    useMemo,
    useState,
} from "react";

export interface UseLocalStorageReturn<T> {
    readonly value: T;

    readonly setValue: (
        value: T,
    ) => void;

    readonly remove: () => void;

    readonly reset: () => void;
}

const useLocalStorage = <T>(
    key: string,
    initialValue: T,
): UseLocalStorageReturn<T> => {
    const readValue = useCallback((): T => {
        const storedValue =
            window.localStorage.getItem(key);

        if (storedValue === null) {
            return initialValue;
        }

        try {
            return JSON.parse(storedValue) as T;
        } catch {
            return initialValue;
        }
    }, [
        key,
        initialValue,
    ]);

    const [value, setValueState] =
        useState<T>(() => readValue());

    const setValue = useCallback(
        (nextValue: T) => {
            setValueState(nextValue);

            window.localStorage.setItem(
                key,
                JSON.stringify(nextValue),
            );
        },
        [key],
    );

    const remove = useCallback(() => {
        window.localStorage.removeItem(key);

        setValueState(initialValue);
    }, [
        key,
        initialValue,
    ]);

    const reset = useCallback(() => {
        setValueState(initialValue);

        window.localStorage.setItem(
            key,
            JSON.stringify(initialValue),
        );
    }, [
        key,
        initialValue,
    ]);

    return useMemo(
        () => ({
            value,
            setValue,
            remove,
            reset,
        }),
        [
            value,
            setValue,
            remove,
            reset,
        ],
    );
};

export default useLocalStorage;