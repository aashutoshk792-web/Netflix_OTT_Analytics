import { useState } from "react";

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

interface UserCreateDialogProps {
    open: boolean;
    onClose: () => void;
    onSave: (user: Partial<User>) => void;
}

const UserCreateDialog = ({
    open,
    onClose,
    onSave,
}: UserCreateDialogProps) => {
   const [formData, setFormData] = useState<Partial<User>>({
    name: "",
    email: "",
    age: 18,
    gender: "Male",
    country: "",
    signup_date: new Date().toISOString().split("T")[0],
    password: "",
    role: "USER",
});

    const handleChange =
        (field: keyof User) =>
        (event: React.ChangeEvent<HTMLInputElement>) => {
            setFormData((prev) => ({
                ...prev,
                [field]: event.target.value,
            }));
        };

    const handleClose = () => {
        setFormData({
            name: "",
            email: "",
            age: 18,
            gender: "Male",
            country: "",
            signup_date: new Date().toISOString().split("T")[0],
            password: "",
            role: "USER",
        });

        onClose();
    };

    const handleSave = () => {
        onSave(formData);

        setFormData({
            name: "",
            email: "",
            age: 18,
            gender: "Male",
            country: "",
            signup_date: new Date().toISOString().split("T")[0],
            password: "",
            role: "USER",
           });
        };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>Create User</DialogTitle>

            <DialogContent>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        label="Name"
                        value={formData.name ?? ""}
                        onChange={handleChange("name")}
                        fullWidth
                    />

                    <TextField
                        label="Email"
                        value={formData.email ?? ""}
                        onChange={handleChange("email")}
                        fullWidth
                    />

                    <TextField
                        label="Country"
                        value={formData.country ?? ""}
                        onChange={handleChange("country")}
                        fullWidth
                    />

                    <TextField
                        label="Age"
                        type="number"
                        value={formData.age ?? ""}
                        onChange={handleChange("age")}
                        fullWidth
                    />

                    <TextField
                        label="Gender"
                        value={formData.gender ?? ""}
                        onChange={handleChange("gender")}
                        fullWidth
                    />

                    <TextField
                        label="Signup Date"
                        type="date"
                        value={formData.signup_date ?? ""}
                        onChange={handleChange("signup_date")}
                        fullWidth
                        slotProps={{
                        inputLabel: {
                        shrink: true,

                        },

                    }}

                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={formData.password ?? ""}
                        onChange={handleChange("password")}
                        fullWidth
                    />

                    <TextField
                        label="Role"
                        value={formData.role ?? ""}
                        onChange={handleChange("role")}
                        fullWidth
                    />
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button
                    onClick={handleClose}
                    color="inherit"
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSave}
                >
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default UserCreateDialog;