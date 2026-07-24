export interface DebouncedFunction<
    T extends (...args: unknown[]) => void,
> {
    (...args: Parameters<T>): void;

    cancel(): void;

    flush(): void;

    pending(): boolean;
}

export const debounce = <
    T extends (...args: unknown[]) => void,
>(
    callback: T,
    delay = 300,
): DebouncedFunction<T> => {
    let timeoutId: ReturnType<
        typeof setTimeout
    > | null = null;

    let lastArgs:
        | Parameters<T>
        | null = null;

    const debounced = (
        ...args: Parameters<T>
    ): void => {
        lastArgs = args;

        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            if (lastArgs !== null) {
                callback(...lastArgs);
            }

            timeoutId = null;
            lastArgs = null;
        }, delay);
    };

    debounced.cancel = (): void => {
        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }

        timeoutId = null;
        lastArgs = null;
    };

    debounced.flush = (): void => {
        if (lastArgs !== null) {
            callback(...lastArgs);
        }

        debounced.cancel();
    };

    debounced.pending = (): boolean => {
        return timeoutId !== null;
    };

    return debounced;
};

export default debounce;