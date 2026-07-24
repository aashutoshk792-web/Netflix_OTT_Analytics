export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type Identifier = string | number;

export type Primitive =
    | string
    | number
    | boolean
    | bigint
    | symbol
    | null
    | undefined;

export interface BaseEntity {
    id: Identifier;

    createdAt: string;

    updatedAt: string;
}

export interface SelectOption<
    TValue = string,
> {
    label: string;

    value: TValue;

    disabled?: boolean;
}

export interface KeyValuePair<
    TValue = unknown,
> {
    key: string;

    value: TValue;
}

export interface Timestamped {
    createdAt: string;

    updatedAt: string;
}

export interface SoftDelete {
    deletedAt?: string | null;
}

export interface Auditable
    extends Timestamped,
        SoftDelete {}

export interface Identifiable {
    id: Identifier;
}

export interface Nameable {
    name: string;
}

export interface Describable {
    description?: string;
}

export interface Entity
    extends BaseEntity,
        Nameable,
        Describable {}