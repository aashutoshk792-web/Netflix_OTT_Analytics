import type {
    ModalSize,
} from "./Modal.types";

export const modalBaseClass =
    "modal";

export const modalSizeStyles: Record<
    ModalSize,
    string
> = {
    small: "modal-small",
    medium: "modal-medium",
    large: "modal-large",
    fullscreen: "modal-fullscreen",
};

export const modalStateStyles = {
    open: "modal-open",
    loading: "modal-loading",
    fullWidth: "modal-full-width",
} as const;

export const modalSectionStyles = {
    backdrop: "modal-backdrop",
    container: "modal-container",
    header: "modal-header",
    body: "modal-body",
    footer: "modal-footer",
    closeButton: "modal-close-button",
} as const;