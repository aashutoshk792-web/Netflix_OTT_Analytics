export interface FormatCurrencyOptions {
    locale?: string;
    currency?: string;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
}

const isValidNumber = (
    value: number,
): boolean => {
    return Number.isFinite(value);
};

export const formatCurrency = (
    value: number,
    options?: FormatCurrencyOptions,
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        options?.locale ?? "en-IN",
        {
            style: "currency",
            currency:
                options?.currency ?? "INR",
            minimumFractionDigits:
                options?.minimumFractionDigits ?? 2,
            maximumFractionDigits:
                options?.maximumFractionDigits ?? 2,
        },
    ).format(value);
};

export const formatCompactCurrency = (
    value: number,
    locale = "en-IN",
    currency = "INR",
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        locale,
        {
            style: "currency",
            currency,
            notation: "compact",
            maximumFractionDigits: 1,
        },
    ).format(value);
};

export const formatAccountingCurrency = (
    value: number,
    locale = "en-IN",
    currency = "INR",
): string => {
    if (!isValidNumber(value)) {
        return "-";
    }

    return new Intl.NumberFormat(
        locale,
        {
            style: "currency",
            currency,
            currencySign: "accounting",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        },
    ).format(value);
};

export default formatCurrency;