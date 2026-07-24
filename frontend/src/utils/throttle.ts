export interface ThrottledFunction<
    T extends (...args: unknown[]) => void,
> {
    (...args: Parameters<T>): void;

    cancel(): void;

    flush(): void;

    pending(): boolean;
}

export const throttle = <
    T extends (...args: unknown[]) => void,
>(
    callback: T,
    delay = 300,
): ThrottledFunction<T> => {
    let waiting = false;

    let timeoutId: ReturnType<
        typeof setTimeout
    > | null = null;

    let lastArgs:
        | Parameters<T>
        | null = null;

    const throttled = (
        ...args: Parameters<T>
    ): void => {
        if (!waiting) {
            callback(...args);

            waiting = true;

            timeoutId = setTimeout(() => {
                waiting = false;

                if (lastArgs !== null) {
                    const argsToRun =
                        lastArgs;

                    lastArgs = null;

                    throttled(...argsToRun);
                }
            }, delay);

            return;
        }

        lastArgs = args;
    };

    throttled.cancel = (): void => {
        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }

        timeoutId = null;
        waiting = false;
        lastArgs = null;
    };

    throttled.flush = (): void => {
        if (lastArgs !== null) {
            const argsToRun = lastArgs;

            lastArgs = null;

            callback(...argsToRun);
        }

        throttled.cancel();
    };

    throttled.pending = (): boolean => {
        return timeoutId !== null;
    };

    return throttled;
};

export default throttle;