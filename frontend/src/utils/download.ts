export interface DownloadOptions {
    filename: string;
    mimeType?: string;
}

const createDownload = (
    blob: Blob,
    filename: string,
): void => {
    const url = URL.createObjectURL(blob);

    try {
        const anchor = document.createElement("a");

        anchor.href = url;
        anchor.download = filename;
        anchor.rel = "noopener";

        document.body.appendChild(anchor);

        anchor.click();

        document.body.removeChild(anchor);
    } finally {
        URL.revokeObjectURL(url);
    }
};

export const downloadText = (
    content: string,
    options: DownloadOptions,
): void => {
    createDownload(
        new Blob(
            [content],
            {
                type:
                    options.mimeType ??
                    "text/plain;charset=utf-8",
            },
        ),
        options.filename,
    );
};

export const downloadJson = (
    data: unknown,
    filename: string,
): void => {
    createDownload(
        new Blob(
            [
                JSON.stringify(
                    data,
                    null,
                    2,
                ),
            ],
            {
                type: "application/json",
            },
        ),
        filename,
    );
};

export const downloadCsv = (
    content: string,
    filename: string,
): void => {
    createDownload(
        new Blob(
            [content],
            {
                type: "text/csv;charset=utf-8",
            },
        ),
        filename,
    );
};

export default downloadText;