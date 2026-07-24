import { useState } from "react";

import {
    Alert,
    Box,
    CircularProgress,
    Container,
    MenuItem,
    Pagination,
    TextField,
    Typography,
} from "@mui/material";

import ContentGrid from "../components/ContentGrid";
import {
    useContents,
    useSearchContents,
} from "../hooks/useContent";

const PAGE_SIZE = 12;

const ContentPage = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [sortBy, setSortBy] = useState("title");

    const {
        data,
        isLoading,
        isError,
    } = useContents(page, PAGE_SIZE);

    const {
        data: searchData,
    } = useSearchContents(
        search,
        genre,
        sortBy,
    );

    const hasFilters =
        search.trim().length > 0 ||
        genre.trim().length > 0;

    const contents = hasFilters
        ? (searchData ?? [])
        : (data?.items ?? []);

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "60vh",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Container maxWidth="lg">
                <Alert severity="error">
                    Failed to load content. Please try again later.
                </Alert>
            </Container>
        );
    }

    return (
        <Container
            maxWidth="xl"
            sx={{ py: 4 }}
        >
            <Typography
                variant="h4"
                component="h1"
                gutterBottom
            >
                Content Library
            </Typography>

            <TextField
                fullWidth
                label="Search Content"
                placeholder="Search by title..."
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                }}
                sx={{ mb: 3 }}
            />

            <TextField
                select
                fullWidth
                label="Genre"
                value={genre}
                onChange={(event) => {
                    setGenre(event.target.value);
                    setPage(1);
                }}
                sx={{ mb: 3 }}
            >
                <MenuItem value="">
                    All Genres
                </MenuItem>

                <MenuItem value="Action">
                    Action
                </MenuItem>

                <MenuItem value="Comedy">
                    Comedy
                </MenuItem>

                <MenuItem value="Drama">
                    Drama
                </MenuItem>

                <MenuItem value="Sci-Fi">
                    Sci-Fi
                </MenuItem>

                <MenuItem value="Romance">
                    Romance
                </MenuItem>

                <MenuItem value="Documentary">
                    Documentary
                </MenuItem>
            </TextField>

            <TextField
                select
                fullWidth
                label="Sort By"
                value={sortBy}
                onChange={(event) =>
                    setSortBy(event.target.value)
                }
                sx={{ mb: 4 }}
            >
                <MenuItem value="title">
                    Title (A-Z)
                </MenuItem>

                <MenuItem value="-title">
                    Title (Z-A)
                </MenuItem>

                <MenuItem value="release_date">
                    Release Date
                </MenuItem>

                <MenuItem value="duration">
                    Duration
                </MenuItem>

                <MenuItem value="rating">
                    Rating
                </MenuItem>
            </TextField>

            {/* Debug Information */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography
                    variant="body2"
                    color="text.secondary"
            >
                    Showing {contents.length} content items
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
            >
                    Total Records: {data?.total_records ?? 0}
                </Typography>
                </Box>

            <ContentGrid
                contents={contents}
                emptyMessage="No content available."
            />

            {/* Pagination Test */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    mt: 5,
                    mb: 5,
                    gap: 2,
                    border: "1px solid #555",
                    borderRadius: 2,
                    p: 3,
                }}
            >
                <Typography variant="h6">
                    Pagination Test
                </Typography>

                <Pagination
                    page={page}
                    count={data?.total_pages ?? 1}
                    color="primary"
                    size="large"
                    showFirstButton
                    showLastButton
                    onChange={(_, value) =>
                        setPage(value)
                    }
                />
            </Box>
        </Container>
    );
};

export default ContentPage;