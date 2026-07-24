import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
} from "react";

export interface UseInfiniteScrollOptions {
    enabled?: boolean;
    threshold?: number;
    root?: Element | null;
    rootMargin?: string;
}

export interface UseInfiniteScrollReturn {
    readonly targetRef: React.RefObject<HTMLDivElement | null>;

    readonly disconnect: () => void;

    readonly reconnect: () => void;
}

const useInfiniteScroll = (
    onLoadMore: () => void,
    options?: UseInfiniteScrollOptions,
): UseInfiniteScrollReturn => {
    const observerRef =
        useRef<IntersectionObserver | null>(null);

    const targetRef =
        useRef<HTMLDivElement | null>(null);

    const disconnect = useCallback(() => {
        observerRef.current?.disconnect();
    }, []);

    const reconnect = useCallback(() => {
        const target = targetRef.current;

        if (
            target &&
            observerRef.current
        ) {
            observerRef.current.observe(target);
        }
    }, []);

    useEffect(() => {
        if (options?.enabled === false) {
            disconnect();
            return;
        }

        observerRef.current =
            new IntersectionObserver(
                (entries) => {
                    const entry = entries[0];

                    if (entry?.isIntersecting) {
                        onLoadMore();
                    }
                },
                {
                    root:
                        options?.root ?? null,

                    rootMargin:
                        options?.rootMargin ??
                        "0px",

                    threshold:
                        options?.threshold ??
                        0.5,
                },
            );

        reconnect();

        return disconnect;
    }, [
        disconnect,
        reconnect,
        onLoadMore,
        options?.enabled,
        options?.root,
        options?.rootMargin,
        options?.threshold,
    ]);

    return useMemo(
        () => ({
            targetRef,

            disconnect,

            reconnect,
        }),
        [
            disconnect,
            reconnect,
        ],
    );
};

export default useInfiniteScroll;