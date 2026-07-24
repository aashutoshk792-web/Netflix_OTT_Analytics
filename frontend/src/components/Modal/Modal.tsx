import { forwardRef } from "react";

import type { ModalProps } from "./Modal.types";

import {
    modalBaseClass,
    modalSectionStyles,
    modalSizeStyles,
    modalStateStyles,
} from "./Modal.styles";

const Modal = forwardRef<
    HTMLDivElement,
    ModalProps
>(
    (
        {
            open,
            children,
            title,
            description,
            footer,
            size = "medium",
            loading = false,
            fullWidth = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!open) {
            return null;
        }

        const classes = [
            modalBaseClass,
            modalSizeStyles[size],
            open
                ? modalStateStyles.open
                : "",
            loading
                ? modalStateStyles.loading
                : "",
            fullWidth
                ? modalStateStyles.fullWidth
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                className={
                    modalSectionStyles.backdrop
                }
            >
                <div
                    ref={ref}
                    className={classes}
                    {...props}
                >
                    {(title ||
                        description) && (
                        <div
                            className={
                                modalSectionStyles.header
                            }
                        >
                            {title && (
                                <h2>{title}</h2>
                            )}

                            {description && (
                                <p>
                                    {
                                        description
                                    }
                                </p>
                            )}
                        </div>
                    )}

                    <div
                        className={
                            modalSectionStyles.body
                        }
                    >
                        {loading
                            ? "Loading..."
                            : children}
                    </div>

                    {footer && (
                        <div
                            className={
                                modalSectionStyles.footer
                            }
                        >
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        );
    },
);

Modal.displayName = "Modal";

export default Modal;