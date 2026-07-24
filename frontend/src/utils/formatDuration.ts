export interface FormatDurationOptions {
    includeHours?: boolean;
    includeMinutes?: boolean;
    includeSeconds?: boolean;
    padWithZero?: boolean;
}

const pad = (
    value: number,
    enabled: boolean,
): string => {
    return enabled
        ? value.toString().padStart(2, "0")
        : value.toString();
};

const isValidDuration = (
    value: number,
): boolean => {
    return Number.isFinite(value) && value >= 0;
};

export const formatDuration = (
    totalSeconds: number,
    options?: FormatDurationOptions,
): string => {
    if (!isValidDuration(totalSeconds)) {
        return "-";
    }

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60,
    );

    const seconds = Math.floor(
        totalSeconds % 60,
    );

    const showHours =
        options?.includeHours ?? hours > 0;

    const showMinutes =
        options?.includeMinutes ?? true;

    const showSeconds =
        options?.includeSeconds ?? true;

    const padWithZero =
        options?.padWithZero ?? true;

    const parts: string[] = [];

    if (showHours) {
        parts.push(
            `${pad(hours, padWithZero)}h`,
        );
    }

    if (showMinutes) {
        parts.push(
            `${pad(minutes, padWithZero)}m`,
        );
    }

    if (showSeconds) {
        parts.push(
            `${pad(seconds, padWithZero)}s`,
        );
    }

    return parts.join(" ");
};

export const formatDurationClock = (
    totalSeconds: number,
): string => {
    if (!isValidDuration(totalSeconds)) {
        return "--:--";
    }

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60,
    );

    const seconds = Math.floor(
        totalSeconds % 60,
    );

    if (hours > 0) {
        return `${pad(hours, true)}:${pad(
            minutes,
            true,
        )}:${pad(seconds, true)}`;
    }

    return `${pad(minutes, true)}:${pad(
        seconds,
        true,
    )}`;
};

export default formatDuration;