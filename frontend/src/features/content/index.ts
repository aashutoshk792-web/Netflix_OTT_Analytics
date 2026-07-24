export { default as ContentPage } from "./pages/ContentPage";

export { default as ContentDetailsPage } from "./pages/ContentDetailsPage";

export { default as WatchPage } from "./pages/WatchPage";

export { default as ContentCard } from "./components/ContentCard";

export { default as ContentGrid } from "./components/ContentGrid";

export {
    useContents,
    useContentDetails,
    useSearchContents,
    useTrendingContents,
    useRecommendedContents,
} from "./hooks/useContent";

export { default as contentService } from "./services/contentService";

export type {
    Content,
    ContentDetails,
    ContentFilters,
    PaginatedContentResponse,
} from "./types/content.types";