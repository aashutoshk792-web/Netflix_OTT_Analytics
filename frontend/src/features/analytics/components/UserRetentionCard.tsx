import { memo } from "react";

import {
    Card,
    CardContent,
    Grid,
    Typography,
    LinearProgress,
    Box,
} from "@mui/material";

export interface UserRetentionCardProps {
    newUsers: number;
    returningUsers: number;
    retentionRate: number;
}

const UserRetentionCard = ({
    newUsers,
    returningUsers,
    retentionRate,
}: UserRetentionCardProps) => {
    return (
        <Card
            sx={{
                borderRadius: 3,
                height: "100%",
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        mb: 3,
                    }}
                >
                    User Retention
                </Typography>

                <Grid
                    container
                    spacing={3}
                >
                    <Grid size={6}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            New Users
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                mt: 1,
                            }}
                        >
                            {newUsers.toLocaleString()}
                        </Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Returning Users
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                mt: 1,
                            }}
                        >
                            {returningUsers.toLocaleString()}
                        </Typography>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                    <Typography
                        variant="body2"
                        sx={{
                            mb: 1,
                        }}
                    >
                        Retention Rate
                    </Typography>

                    <LinearProgress
                        variant="determinate"
                        value={retentionRate}
                        sx={{
                            height: 10,
                            borderRadius: 5,
                        }}
                    />

                    <Typography
                        variant="h6"
                        sx={{
                            mt: 2,
                            fontWeight: 700,
                        }}
                    >
                        {retentionRate.toFixed(2)}%
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

UserRetentionCard.displayName =
    "UserRetentionCard";

export default memo(UserRetentionCard);