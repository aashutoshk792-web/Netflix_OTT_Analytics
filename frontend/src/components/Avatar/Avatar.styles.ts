import type {
    AvatarProps,
    AvatarSize,
    AvatarShape,
} from "./Avatar.types";

export const avatarBaseClass =
    "avatar";

export const avatarSizeStyles: Record<
    AvatarSize,
    string
> = {
    xs: "avatar-xs",
    sm: "avatar-sm",
    md: "avatar-md",
    lg: "avatar-lg",
    xl: "avatar-xl",
};

export const avatarShapeStyles: Record<
    AvatarShape,
    string
> = {
    circle: "avatar-circle",
    rounded: "avatar-rounded",
    square: "avatar-square",
};

export const avatarStateStyles = {
    loading: "avatar-loading",
    bordered: "avatar-bordered",
} as const;

export const avatarSectionStyles = {
    container: "avatar-container",
    image: "avatar-image",
    fallback: "avatar-fallback",
    icon: "avatar-icon",
} as const;

export type AvatarClassProps = Pick<
    AvatarProps,
    | "size"
    | "shape"
    | "loading"
    | "bordered"
>;