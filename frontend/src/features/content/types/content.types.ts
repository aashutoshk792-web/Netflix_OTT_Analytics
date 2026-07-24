export type ContentType = "MOVIE" | "SERIES";

export interface Content {
    id: number;
    title: string;
    description: string;
    type: ContentType;
    genre: string;
    releaseYear: number;
    rating: number;
    duration: number;
    thumbnailUrl: string;
}

export interface ContentDetails extends Content {
    videoUrl: string;
    bannerUrl: string;
    cast: string[];
    director: string;
    language: string;
    maturityRating: string;

    watchProgress?: number;
    isCompleted?: boolean;
    lastWatchTime?: number;
    relatedContents?: Content[];
}

export interface ContentFilters {
    search?: string;
    type?: ContentType;
    genre?: string;
    releaseYear?: number;
    sortBy?: string;
    order?: "asc" | "desc";
}

export interface PaginatedContentResponse {
    items: Content[];
    page: number;
    size: number;
    total_records: number;
    total_pages: number;
    has_next: boolean;
    has_previous: boolean;
}

