import {
    useMutation,
    useQuery,
} from "@tanstack/react-query";

import { queryKeys } from "../../../services";
import { contentService } from "../services/contentService";

export const useContents = (
    page: number = 1,
    size: number = 12,
) => {
    return useQuery({
        queryKey: [
            ...queryKeys.content.list,
            page,
            size,
        ],
        queryFn: () =>
            contentService.getContents(
                page,
                size,
            ),
    });
};

export const useContentDetails = (
    id: number,
) => {
    return useQuery({
        queryKey:
            queryKeys.content.detail(id),
        queryFn: () =>
            contentService.getContentById(
                id,
            ),
        enabled: id > 0,
    });
};

export const useSearchContents = (
    query: string,
    genre?: string,
    sortBy: string = "title",
) => {
    return useQuery({
        queryKey: [
            ...queryKeys.content.search(
                query,
            ),
            genre,
            sortBy,
        ],
        queryFn: () =>
            contentService.searchContents(
                query,
                genre,
                sortBy,
            ),
        enabled:
            query.trim().length > 0 ||
            !!genre,
    });
};

export const useRelatedContents = (
    contentId: number,
) => {
    return useQuery({
        queryKey: [
            "related-content",
            contentId,
        ],
        queryFn: () =>
            contentService.getRelatedContents(
                contentId,
            ),
        enabled: contentId > 0,
    });
};

export const useTrendingContents = () => {
    return useQuery({
        queryKey:
            queryKeys.content.trending,
        queryFn: () =>
            contentService.getTrendingContents(),
    });
};

export const useRecommendedContents = () => {
    return useQuery({
        queryKey:
            queryKeys.content.recommended,
        queryFn: () =>
            contentService.getRecommendedContents(),
    });
};

export const useCreateWatchHistory = () => {
    return useMutation({
        mutationFn: contentService.createWatchHistory,
    });
};

export const useUpdateWatchProgress = () => {
    return useMutation({
        mutationFn: ({
            userId,
            contentId,
            data,
        }: {
            userId: number;
            contentId: number;
            data: {
                watch_time: number;
                watch_percentage: number;
                completed: boolean;
            };
        }) =>
            contentService.updateWatchProgress(
                userId,
                contentId,
                data,
            ),
    });
};

export const useWatchHistory = (
    userId: number,
) => {
    return useQuery({
        queryKey: [
            "watch-history",
            userId,
        ],
        queryFn: () =>
            contentService.getWatchHistory(
                userId,
            ),
        enabled: userId > 0,
    });
};

export const useContinueWatching = (
    userId: number,
) => {
    return useQuery({
        queryKey: [
            "continue-watching",
            userId,
        ],
        queryFn: () =>
            contentService.getContinueWatching(
                userId,
            ),
        enabled: userId > 0,
    });
};