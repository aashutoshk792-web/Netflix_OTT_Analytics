import type {
    SkeletonProps,
} from "./Skeleton.types";

export const skeletonBaseClass =
    "skeleton";

export const skeletonVariantStyles = {
    text: "skeleton-text",
    rectangular: "skeleton-rectangular",
    rounded: "skeleton-rounded",
    circular: "skeleton-circular",
} as const;

export const skeletonAnimationStyles = {
    pulse: "skeleton-pulse",
    wave: "skeleton-wave",
    false: "skeleton-static",
} as const;

export const skeletonStateStyles = {
    loading: "skeleton-loading",
} as const;

export const skeletonSectionStyles = {
    container: "skeleton-container",
    item: "skeleton-item",
} as const;

export type SkeletonClassProps = Pick<
    SkeletonProps,
    | "variant"
    | "animation"
    | "loading"
>;