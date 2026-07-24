export const queryKeys = {
    auth: {
        currentUser: ["auth", "current-user"] as const,
    },

    dashboard: {
        summary: ["dashboard", "summary"] as const,
        analytics: ["dashboard", "analytics"] as const,
        recentActivity: [
            "dashboard",
            "recent-activity",
        ] as const,
    },

    content: {
        list: ["content", "list"] as const,

        detail: (id: number) =>
            ["content", "detail", id] as const,

        search: (query: string) =>
            ["content", "search", query] as const,

        trending: [
            "content",
            "trending",
        ] as const,

        recommended: [
            "content",
            "recommended",
        ] as const,
    },
} as const;

export type QueryKeys = typeof queryKeys;