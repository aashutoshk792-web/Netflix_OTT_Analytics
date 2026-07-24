import { contentApi } from "../../../services";

import type {
    Content,
    ContentDetails,
    PaginatedContentResponse,
} from "../types/content.types";

export const contentService = {
    async getContents(
        page: number = 1,
        size: number = 12,
    ): Promise<PaginatedContentResponse> {
        return contentApi.getContents(
            page,
            size,
        );
    },

    async getContentById(
        id: number,
    ): Promise<ContentDetails> {
        return contentApi.getContentById(id);
    },

    async searchContents(
        query: string,
        genre?: string,
        sortBy: string = "title",
    ): Promise<Content[]> {
        return contentApi.searchContents(
            query,
            genre,
            sortBy,
        );
    },

    async getRelatedContents(
        contentId: number,
    ): Promise<Content[]> {
        return contentApi.getRelatedContents(
            contentId,
        );
    },

    async getTrendingContents(): Promise<Content[]> {
        return contentApi.getTrendingContents();
    },

    async getRecommendedContents(): Promise<Content[]> {
        return contentApi.getRecommendedContents();
    },

    async createWatchHistory(data: {
        user_id: number;
        content_id: number;
        watch_time: number;
        watch_percentage: number;
        completed: boolean;
    }) {
        return contentApi.createWatchHistory(data);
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
        return contentApi.updateWatchProgress(
            userId,
            contentId,
            data,
        );
    },

    async getWatchHistory(
        userId: number,
    ) {
        return contentApi.getWatchHistory(
            userId,
        );
    },

    async getContinueWatching(
        userId: number,
    ) {
        return contentApi.getContinueWatching(
            userId,
        );
    },
};

export default contentService;