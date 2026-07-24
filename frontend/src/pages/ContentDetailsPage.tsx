import { Container, Typography } from "@mui/material";

const ContentDetailsPage = () => {
    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 700,
                }}
            >
                Content Details
            </Typography>
        </Container>
    );
};

export default ContentDetailsPage;