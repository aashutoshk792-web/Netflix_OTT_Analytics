import axiosInstance from "./axios";

import type {
    Content,
    ContentDetails,
    PaginatedContentResponse,
} from "../../features/content/types/content.types";

interface BackendContent {
    content_id: number;
    title: string;
    description: string;
    content_type: string;
    genre: string;
    release_date: string;
    rating: number;
    duration: number;
    thumbnail_url: string;
    banner_url?: string;
    video_url?: string;
    director?: string;
    language?: string;
    maturity_rating?: string;
    cast?: string[];
}

interface BackendPaginatedResponse {
    items: BackendContent[];
    page: number;
    size: number;
    total_records: number;
    total_pages: number;
    has_next: boolean;
    has_previous: boolean;
}

const mapContent = (
    item: BackendContent,
): Content => ({
    id: item.content_id,
    title: item.title,
    description: item.description,
    type:
        item.content_type.toUpperCase() === "MOVIE"
            ? "MOVIE"
            : "SERIES",
    genre: item.genre,
    releaseYear: new Date(
        item.release_date,
    ).getFullYear(),
    rating: item.rating,
    duration: item.duration,
    thumbnailUrl: item.thumbnail_url,
});

const mapContentDetails = (
    item: BackendContent,
): ContentDetails => ({
    ...mapContent(item),
    bannerUrl: item.banner_url ?? "",
    videoUrl: item.video_url ?? "",
    director: item.director ?? "",
    language: item.language ?? "",
    maturityRating: item.maturity_rating ?? "",
    cast: item.cast ?? [],
});

export const contentApi = {
    async getContents(
        page: number = 1,
        size: number = 12,
    ): Promise<PaginatedContentResponse> {
        const { data } =
            await axiosInstance.get<BackendPaginatedResponse>(
                "/content",
                {
                    params: {
                        page,
                        size,
                    },
                },
            );

        return {
            ...data,
            items: data.items.map(mapContent),
        };
    },

    async getContentById(
        id: number,
    ): Promise<ContentDetails> {
        const { data } =
            await axiosInstance.get<BackendContent>(
                `/content/${id}`,
            );

        return mapContentDetails(data);
    },

    async searchContents(
        query: string,
        genre?: string,
        sortBy: string = "title",
    ): Promise<Content[]> {
        const order =
            sortBy.startsWith("-") ? "desc" : "asc";

        const sortField =
            sortBy.startsWith("-")
                ? sortBy.substring(1)
                : sortBy;

        const { data } =
            await axiosInstance.get<BackendPaginatedResponse>(
                "/content",
                {
                    params: {
                        search:
                            query.trim().length > 0
                                ? query
                                : undefined,
                        genre:
                            genre && genre.length > 0
                                ? genre
                                : undefined,
                        sort_by: sortField,
                        order,
                    },
                },
            );

        return data.items.map(mapContent);
    },

    async getRelatedContents(
        contentId: number,
    ): Promise<Content[]> {
        const { data } =
            await axiosInstance.get<BackendContent[]>(
                `/content/${contentId}/related`,
            );

        return data.map(mapContent);
    },

    async getTrendingContents(): Promise<Content[]> {
        const { data } =
            await axiosInstance.get<BackendContent[]>(
                "/content/trending",
            );

        return data.map(mapContent);
    },

    async getRecommendedContents(): Promise<Content[]> {
        const { data } =
            await axiosInstance.get<BackendContent[]>(
                "/content/recommended",
            );

        return data.map(mapContent);
    },

    async createWatchHistory(data: {
        user_id: number;
        content_id: number;
        watch_time: number;
        watch_percentage: number;
        completed: boolean;
    }) {
        const response =
            await axiosInstance.post(
                "/watch-history",
                data,
            );

        return response.data;
    },

    async updateWatchProgress(
        userId: number,
        contentId: number,
        data: {
            watch_time: number;
            watch_percentage: number;
            completed: boolean;
        },
    ) {
        const response =
            await axiosInstance.put(
                `/watch-history/${userId}/${contentId}`,
                data,
            );

        return response.data;
    },

    async getWatchHistory(
        userId: number,
    ) {
        const response =
            await axiosInstance.get(
                `/watch-history/${userId}`,
            );

        return response.data;
    },

    async getContinueWatching(
        userId: number,
    ) {
        const response =
            await axiosInstance.get(
                `/watch-history/continue/${userId}`,
            );

        return response.data;
    },
};

export default contentApi;