import {
    useCallback,
    useMemo,
    useState,
} from "react";

export interface UseBooleanReturn {
    readonly value: boolean;

    readonly setTrue: () => void;

    readonly setFalse: () => void;

    readonly toggle: () => void;

    readonly setValue: (
        value: boolean,
    ) => void;

    readonly reset: () => void;
}

const useBoolean = (
    initialValue = false,
): UseBooleanReturn => {
    const [value, updateValue] =
        useState<boolean>(initialValue);

    const setTrue = useCallback(() => {
        updateValue(true);
    }, []);

    const setFalse = useCallback(() => {
        updateValue(false);
    }, []);

    const toggle = useCallback(() => {
        updateValue(
            (previous) => !previous,
        );
    }, []);

    const setValue = useCallback(
        (nextValue: boolean) => {
            updateValue(nextValue);
        },
        [],
    );

    const reset = useCallback(() => {
        updateValue(initialValue);
    }, [initialValue]);

    return useMemo(
        () => ({
            value,

            setTrue,

            setFalse,

            toggle,

            setValue,

            reset,
        }),
        [
            value,
            setTrue,
            setFalse,
            toggle,
            setValue,
            reset,
        ],
    );
};

export default useBoolean;