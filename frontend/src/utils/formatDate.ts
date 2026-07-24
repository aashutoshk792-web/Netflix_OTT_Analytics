export interface FormatDateOptions {
    locale?: string;
    dateStyle?: Intl.DateTimeFormatOptions["dateStyle"];
    timeStyle?: Intl.DateTimeFormatOptions["timeStyle"];
}

const createDate = (
    value: Date | string | number,
): Date => {
    return value instanceof Date
        ? value
        : new Date(value);
};

export const formatDate = (
    value: Date | string | number,
    options?: FormatDateOptions,
): string => {
    const date = createDate(value);

    if (Number.isNaN(date.getTime())) {
        return "-";
    }

    return new Intl.DateTimeFormat(
        options?.locale ?? "en-IN",
        {
            dateStyle:
                options?.dateStyle ??
                "medium",

            timeStyle:
                options?.timeStyle,
        },
    ).format(date);
};

export const formatDateTime = (
    value: Date | string | number,
    locale = "en-IN",
): string => {
    return formatDate(value, {
        locale,
        dateStyle: "medium",
        timeStyle: "short",
    });
};

export const formatShortDate = (
    value: Date | string | number,
    locale = "en-IN",
): string => {
    return formatDate(value, {
        locale,
        dateStyle: "short",
    });
};

export default formatDate;