import { memo } from "react";
import {
    Card,
    CardContent,
    Typography,
} from "@mui/material";

interface KPICardProps {
    title: string;
    value: string;
}

const KPICard = ({
    title,
    value,
}: KPICardProps) => {
    return (
        <Card
            sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: 3,
            }}
        >
            <CardContent>
                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    {title}
                </Typography>

                <Typography
                    variant="h4"
                    sx={{ mt: 1, fontWeight: 700 }}
                >
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default memo(KPICard);