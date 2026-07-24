import {
    useEffect,
    useRef,
} from "react";

export interface UseDocumentTitleOptions {
    restoreOnUnmount?: boolean;
}

const useDocumentTitle = (
    title: string,
    options?: UseDocumentTitleOptions,
): void => {
    const previousTitleRef = useRef<string>(document.title);

    useEffect(() => {
        const previousTitle = document.title;

        previousTitleRef.current = previousTitle;

        document.title = title;

        return () => {
            if (options?.restoreOnUnmount ?? true) {
                document.title = previousTitleRef.current;
            }
        };
    }, [
        title,
        options?.restoreOnUnmount,
    ]);
};

export default useDocumentTitle;