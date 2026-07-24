import {
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import type { User } from "../types/user.types";

interface UserDetailsDialogProps {
    open: boolean;
    user: User | null;
    onClose: () => void;
}

const UserDetailsDialog = ({
    open,
    user,
    onClose,
}: UserDetailsDialogProps) => {
    if (!user) {
        return null;
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>
                User Details
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2}>
                    <Typography>
                        <strong>Name:</strong> {user.name}
                    </Typography>

                    <Divider />

                    <Typography>
                        <strong>Email:</strong> {user.email}
                    </Typography>

                    <Divider />

                    <Typography>
                        <strong>Country:</strong> {user.country}
                    </Typography>

                    <Divider />

                    <Typography>
                        <strong>Gender:</strong> {user.gender}
                    </Typography>

                    <Divider />

                    <Typography>
                        <strong>Role:</strong>
                    </Typography>

                    <Chip
                        label={user.role}
                        color={
                            user.role === "ADMIN"
                                ? "warning"
                                : "primary"
                        }
                        size="small"
                        variant="outlined"
                        sx={{
                            width: "fit-content",
                        }}
                    />

                    <Divider />

                    <Typography>
                        <strong>Status:</strong>
                    </Typography>

                    <Chip
                        label={
                            user.is_active
                                ? "Active"
                                : "Inactive"
                        }
                        color={
                            user.is_active
                                ? "success"
                                : "error"
                        }
                        size="small"
                        sx={{
                            width: "fit-content",
                        }}
                    />

                    <Divider />

                    <Typography variant="body2" color="text.secondary">
                        <strong>User ID:</strong> {user.user_id}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        <strong>Created:</strong> {user.created_at}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        <strong>Updated:</strong> {user.updated_at}
                    </Typography>
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button
                    onClick={onClose}
                    variant="contained"
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default UserDetailsDialog;