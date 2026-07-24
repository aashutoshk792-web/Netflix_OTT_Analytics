import {
    useCallback,
    useMemo,
    useState,
} from "react";

export interface UseDisclosureReturn {
    readonly open: boolean;

    readonly onOpen: () => void;

    readonly onClose: () => void;

    readonly onToggle: () => void;

    readonly setOpen: (
        value: boolean,
    ) => void;

    readonly reset: () => void;
}

const useDisclosure = (
    defaultOpen = false,
): UseDisclosureReturn => {
    const [open, updateOpen] =
        useState(defaultOpen);

    const onOpen = useCallback(() => {
        updateOpen(true);
    }, []);

    const onClose = useCallback(() => {
        updateOpen(false);
    }, []);

    const onToggle = useCallback(() => {
        updateOpen(
            (previous) => !previous,
        );
    }, []);

    const setOpen = useCallback(
        (value: boolean) => {
            updateOpen(value);
        },
        [],
    );

    const reset = useCallback(() => {
        updateOpen(defaultOpen);
    }, [defaultOpen]);

    return useMemo(
        () => ({
            open,

            onOpen,

            onClose,

            onToggle,

            setOpen,

            reset,
        }),
        [
            open,
            onOpen,
            onClose,
            onToggle,
            setOpen,
            reset,
        ],
    );
};

export default useDisclosure;