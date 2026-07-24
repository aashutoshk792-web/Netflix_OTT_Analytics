export interface FormatNumberOptions {
    locale?: string;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    useGrouping?: boolean;
}

const isValidNumber = (
    value: number,
): boolean => {
    return Number.isFinite(value);
};

export const formatNumber = (
    value: number,
    options?: FormatNumberOptions,
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        options?.locale ?? "en-IN",
        {
            minimumFractionDigits:
                options?.minimumFractionDigits ?? 0,

            maximumFractionDigits:
                options?.maximumFractionDigits ?? 2,

            useGrouping:
                options?.useGrouping ?? true,
        },
    ).format(value);
};

export const formatCompactNumber = (
    value: number,
    locale = "en-IN",
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        locale,
        {
            notation: "compact",
            maximumFractionDigits: 1,
        },
    ).format(value);
};

export const formatPercentage = (
    value: number,
    locale = "en-IN",
    maximumFractionDigits = 2,
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        locale,
        {
            style: "percent",
            maximumFractionDigits,
        },
    ).format(value);
};

export default formatNumber;