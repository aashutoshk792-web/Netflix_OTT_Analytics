import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Divider,
    Grid,
    Stack,
    Typography,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import StarIcon from "@mui/icons-material/Star";

import { useNavigate, useParams } from "react-router-dom";

import {
    useContentDetails,
    useRelatedContents,
} from "../hooks/useContent";

import ContentGrid from "../components/ContentGrid";

const ContentDetailsPage = () => {
    const navigate = useNavigate();

    const { id } = useParams();

    const {
        data: content,
        isLoading,
        isError,
    } = useContentDetails(Number(id));

    const {
        data: relatedContents = [],
        isLoading: relatedLoading,
    } = useRelatedContents(Number(id));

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

    if (isError || !content) {
        return (
            <Container
                maxWidth="lg"
                sx={{ py: 4 }}
            >
                <Alert severity="error">
                    Failed to load content details.
                </Alert>
            </Container>
        );
    }

    return (
        <Container
            maxWidth="xl"
            sx={{ py: 4 }}
        >
            <Grid
                container
                spacing={5}
            >
                <Grid
                    size={{
                        xs: 12,
                        md: 4,
                    }}
                >
                    <Card
                        elevation={8}
                        sx={{
                            borderRadius: 3,
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={content.thumbnailUrl}
                            alt={content.title}
                            sx={{
                                height: 650,
                                objectFit: "cover",
                            }}
                        />
                    </Card>
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 8,
                    }}
                >
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        {content.title}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            mb: 3,
                            flexWrap: "wrap",
                        }}
                    >
                        <Chip
                            label={content.type}
                            color="primary"
                        />

                        <Chip
                            label={content.genre}
                        />

                        <Chip
                            label={`${content.releaseYear}`}
                        />

                        <Chip
                            icon={<StarIcon />}
                            label={content.rating}
                            color="warning"
                        />

                        <Chip
                            label={`${content.duration} min`}
                        />
                    </Stack>

                    <Typography
                        variant="body1"
                        sx={{
                            mb: 4,
                            lineHeight: 2,
                        }}
                    >
                        {content.description}
                    </Typography>

                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<PlayArrowIcon />}
                        onClick={() =>
                            navigate(
                                `/watch/${content.id}`,
                            )
                        }
                    >
                        Play Now
                    </Button>

                    <Divider
                        sx={{
                            my: 4,
                        }}
                    />

                    <Grid
                        container
                        spacing={2}
                    >
                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <Card>
                                <CardContent>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                    >
                                        Director
                                    </Typography>

                                    <Typography variant="h6">
                                        {content.director ||
                                            "N/A"}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <Card>
                                <CardContent>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                    >
                                        Language
                                    </Typography>

                                    <Typography variant="h6">
                                        {content.language ||
                                            "N/A"}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <Card>
                                <CardContent>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                    >
                                        Maturity Rating
                                    </Typography>

                                    <Typography variant="h6">
                                        {content.maturityRating ||
                                            "N/A"}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <Card>
                                <CardContent>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                    >
                                        Cast
                                    </Typography>

                                    <Typography variant="h6">
                                        {content.cast.length >
                                        0
                                            ? content.cast.join(
                                                  ", ",
                                              )
                                            : "N/A"}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>

            <Divider
                sx={{
                    my: 6,
                }}
            />

            <Typography
                variant="h4"
                sx={{
                    mb: 3,
                    fontWeight: 700,
                }}
            >
                More Like This
            </Typography>

            {relatedLoading ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 4,
                    }}
                >
                    <CircularProgress />
                </Box>
            ) : (
                <ContentGrid
                    contents={relatedContents}
                    emptyMessage="No related content found."
                />
            )}
        </Container>
    );
};

export default ContentDetailsPage;