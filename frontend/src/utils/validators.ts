const EMAIL_REGEX =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isEmail = (
    value: string,
): boolean => {
    return EMAIL_REGEX.test(
        value.trim(),
    );
};

export const isRequired = (
    value: unknown,
): boolean => {
    if (
        value === null ||
        value === undefined
    ) {
        return false;
    }

    if (typeof value === "string") {
        return value.trim().length > 0;
    }

    return true;
};

export const minLength = (
    value: string,
    length: number,
): boolean => {
    return value.trim().length >= length;
};

export const maxLength = (
    value: string,
    length: number,
): boolean => {
    return value.trim().length <= length;
};

export const isPositiveNumber = (
    value: number,
): boolean => {
    return (
        Number.isFinite(value) &&
        value > 0
    );
};

export const isUrl = (
    value: string,
): boolean => {
    try {
        new URL(value);

        return true;
    } catch {
        return false;
    }
};

export const isPhoneNumber = (
    value: string,
): boolean => {
    return /^\+?[1-9]\d{9,14}$/.test(
        value.trim(),
    );
};

export default {
    isEmail,
    isRequired,
    minLength,
    maxLength,
    isPositiveNumber,
    isUrl,
    isPhoneNumber,
};