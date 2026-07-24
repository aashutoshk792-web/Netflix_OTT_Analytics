export interface StorageAdapter {
    get<T>(key: string): T | null;

    set<T>(key: string, value: T): void;

    remove(key: string): void;

    has(key: string): boolean;

    clear(): void;
}

class LocalStorageAdapter
    implements StorageAdapter {

    get<T>(key: string): T | null {
        const value =
            window.localStorage.getItem(key);

        if (value === null) {
            return null;
        }

        try {
            return JSON.parse(value) as T;
        } catch {
            return null;
        }
    }

    set<T>(
        key: string,
        value: T,
    ): void {
        window.localStorage.setItem(
            key,
            JSON.stringify(value),
        );
    }

    remove(key: string): void {
        window.localStorage.removeItem(key);
    }

    has(key: string): boolean {
        return (
            window.localStorage.getItem(key) !==
            null
        );
    }

    clear(): void {
        window.localStorage.clear();
    }
}

export const storage =
    new LocalStorageAdapter();

export default storage;