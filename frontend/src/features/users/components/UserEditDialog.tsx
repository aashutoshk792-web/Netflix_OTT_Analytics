import { useMemo, useState } from "react";

import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
} from "@mui/material";

import type { User } from "../types/user.types";

interface UserEditDialogProps {
    open: boolean;
    user: User | null;
    onClose: () => void;
    onSave: (user: User) => void;
}

const UserEditDialog = ({
    open,
    user,
    onClose,
    onSave,
}: UserEditDialogProps) => {
    const initialUser = useMemo(
        () => user,
        [user],
    );

    const [formData, setFormData] =
        useState<User | null>(initialUser);

    if (!formData) {
        return null;
    }

    const handleChange =
        (field: keyof User) =>
        (
            event: React.ChangeEvent<HTMLInputElement>,
        ) => {
            setFormData((previous) =>
                previous
                    ? {
                          ...previous,
                          [field]:
                              event.target.value,
                      }
                    : previous,
            );
        };

    const handleSave = () => {
        if (formData) {
            onSave(formData);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>
                Edit User
            </DialogTitle>

            <DialogContent>
                <Stack
                    spacing={2}
                    sx={{ mt: 1 }}
                >
                    <TextField
                        label="Name"
                        value={formData.name}
                        onChange={handleChange(
                            "name",
                        )}
                        fullWidth
                    />

                    <TextField
                        label="Email"
                        value={formData.email}
                        onChange={handleChange(
                            "email",
                        )}
                        fullWidth
                    />

                    <TextField
                        label="Country"
                        value={formData.country}
                        onChange={handleChange(
                            "country",
                        )}
                        fullWidth
                    />

                    <TextField
                        label="Role"
                        value={formData.role}
                        onChange={handleChange(
                            "role",
                        )}
                        fullWidth
                    />
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button
                    onClick={onClose}
                    color="inherit"
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSave}
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default UserEditDialog;