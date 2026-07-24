import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Stack,
    Typography,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useParams } from "react-router-dom";

import {
    useContentDetails,
    useCreateWatchHistory,
    useUpdateWatchProgress,
    useRelatedContents,
} from "../hooks/useContent";

const WatchPage = () => {
    const { id } = useParams();

    const {
    data: content,
    isLoading,
    isError,
} = useContentDetails(Number(id));

const createHistory =
    useCreateWatchHistory();

const updateProgress =
    useUpdateWatchProgress();

const {
    data: relatedContents = [],
} = useRelatedContents(
    Number(id),
);

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "70vh",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !content) {
        return (
            <Container
                maxWidth="lg"
                sx={{ py: 5 }}
            >
                <Alert severity="error">
                    Failed to load video.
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
                gutterBottom
                sx={{
                    fontWeight: 700,
                }}
            >
                {content.title}
            </Typography>

            <Box
                sx={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    bgcolor: "#000",
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                    mb: 3,
                }}
            >
                {content.videoUrl ? (
                    <video
                        controls
                        width="100%"
                        height="100%"
                        poster={content.bannerUrl}
                        onTimeUpdate={(event) => {
                            const video =
                            event.currentTarget;

                        if (!content) return;

                        updateProgress.mutate({
                            userId: 1,
                            contentId: content.id,
                            data: {
                            watch_time:
                                video.currentTime,
                            watch_percentage:
                                video.duration > 0
                                    ? (
                                        video.currentTime /
                                        video.duration
                                    ) * 100
                                  : 0,
                            completed:
                                    video.duration > 0 &&
                                    video.currentTime >=
                                        video.duration * 0.95,
                        },
                    });
                }}
            >
                        <source
                            src={content.videoUrl}
                            type="video/mp4"
                        />
                    </video>
                ) : (
                    <Stack
                        spacing={2}
                        sx={{
                            alignItems: "center",
                        }}
                    >
                        <PlayArrowIcon
                            sx={{
                                fontSize: 70,
                                color: "white",
                            }}
                        />

                        <Typography color="white">
                            Video not available
                        </Typography>
                    </Stack>
                )}
            </Box>

            <Typography
                variant="body1"
                sx={{ mb: 3 }}
            >
                {content.description}
            </Typography>

            <Button
                variant="contained"
                startIcon={<PlayArrowIcon />}
                onClick={() => {
                if (!content) return;

               createHistory.mutate({
                user_id: 1,
                content_id: content.id,
                watch_time: 0,
                watch_percentage: 0,
               completed: false,
              });
           }}
        >
            Play
          </Button>

          <Typography
    variant="h5"
    sx={{
        mt: 5,
        mb: 3,
        fontWeight: 700,
    }}
>
    Related Content
</Typography>

{relatedContents.length > 0 && (
    <Box
        sx={{
            display: "grid",
            gridTemplateColumns:
                "repeat(auto-fill,minmax(220px,1fr))",
            gap: 3,
        }}
    >
        {relatedContents.map((item) => (
            <Box
                key={item.id}
                sx={{
                    borderRadius: 2,
                    overflow: "hidden",
                    bgcolor: "background.paper",
                    boxShadow: 2,
                }}
            >
                <Box
                    component="img"
                    src={item.thumbnailUrl}
                    alt={item.title}
                    sx={{
                        width: "100%",
                        height: 280,
                        objectFit: "cover",
                    }}
                />

                <Box sx={{ p: 2 }}>
                    <Typography
                        variant="subtitle1"
                        sx={{
                            fontWeight: 600,
                        }}
                    >
                        {item.title}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {item.genre}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        ⭐ {item.rating}
                    </Typography>
                </Box>
            </Box>
        ))}
    </Box>
)}
        </Container>
    );
};

export default WatchPage;