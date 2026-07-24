import { memo, useState } from "react";
import UserDetailsDialog from "../components/UserDetailsDialog";
import UserEditDialog from "../components/UserEditDialog";
import type { User } from "../types/user.types";
import usersService from "../services/usersService";
import { useQueryClient } from "@tanstack/react-query";
import UserCreateDialog from "../components/UserCreateDialog";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Container,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

import useUsers from "../hooks/useUsers";

const UsersPage = () => {
    const queryClient = useQueryClient();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    const [editUser, setEditUser] = useState<User | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const { data, isLoading, isError } = useUsers({
        page,
        size: 20,
        search: search || undefined,
    });

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !data) {
        return (
            <Container
                maxWidth="lg"
                sx={{ py: 4 }}
            >
                <Alert severity="error">
                    Unable to load users.
                </Alert>
            </Container>
        );
    }

    const filteredUsers = data.items.filter((user) => {
        if (!search.trim()) {
            return true;
        }

        const keyword = search.toLowerCase();

        return (
            user.name.toLowerCase().includes(keyword) ||
            user.email.toLowerCase().includes(keyword)
        );
    });

    return (
        <Container
            maxWidth="xl"
            sx={{ py: 4 }}
        >
            <Box
    sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 3,
    }}
>
        <Typography
            variant="h4"
            sx={{
            fontWeight: 700,
        }}
    >
        Users Management
    </Typography>

    <Button
        variant="contained"
        onClick={() => setCreateDialogOpen(true)}
    >
        Add User
    </Button>
      </Box>

            <TextField
                fullWidth
                label="Search Users"
                placeholder="Search by name or email..."
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                }}
                sx={{ mb: 3 }}
            />

            <Grid
                container
                spacing={2}
                sx={{ mb: 3 }}
            >
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Total Users
                            </Typography>

                            <Typography variant="h4">
                                {filteredUsers.length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Active Users
                            </Typography>

                            <Typography variant="h4">
                                {
                                    filteredUsers.filter(
                                        (u) => u.is_active,
                                    ).length
                                }
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Admin Users
                            </Typography>

                            <Typography variant="h4">
                                {
                                    filteredUsers.filter(
                                        (u) => u.role === "ADMIN",
                                    ).length
                                }
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Country</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="center">
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredUsers.map((user) => (
                            <TableRow key={user.user_id}>
                                <TableCell>{user.name}</TableCell>

                                <TableCell>{user.email}</TableCell>

                                <TableCell>{user.country}</TableCell>

                                <TableCell>
                                    <Chip
                                        label={user.role}
                                        color={
                                            user.role === "ADMIN"
                                                ? "warning"
                                                : "primary"
                                        }
                                        size="small"
                                        variant="outlined"
                                    />
                                </TableCell>

                                <TableCell>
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
                                    />
                                </TableCell>

                                <TableCell align="center">
                                    <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        gap: 1,
                                    }}
                                >
                                <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => {
                                    setSelectedUser(user);
                                    setDialogOpen(true);
                                    }}
                                >
                                    View
                                </Button>

                                <Button
                                    variant="outlined"
                                    size="small"
                                    color="warning"
                                    onClick={() => {
                                    setEditUser(user);
                                    setEditDialogOpen(true);
                                    }}
                                >
                                     Edit
                                </Button>

                                <Button
                                    variant="outlined"
                                    size="small"
                                    color="error"
                                    onClick={async () => {
                                        if (!confirm("Are you sure you want to delete this user?")) {
                                        return;
                                    }

                                    await usersService.deleteUser(
                                        String(user.user_id)
                                    );

                                    await queryClient.invalidateQueries({
                                        queryKey: ["users"],
                                   });
                                }}
                            >
                                Delete
                            </Button>
                                </Box>
                            </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <Box
                sx={{
                    mt: 3,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 2,
                }}
            >
                <Button
                    variant="outlined"
                    disabled={page === 1}
                    onClick={() =>
                        setPage((prev) => prev - 1)
                    }
                >
                    Previous
                </Button>

                <Typography
                    sx={{
                        fontWeight: 600,
                    }}
                >
                    {`Page ${page}`}
                </Typography>

                <Button
                    variant="contained"
                    disabled={data.items.length < 20}
                    onClick={() =>
                        setPage((prev) => prev + 1)
                    }
                >
                    Next
                </Button>
            </Box>

            <UserCreateDialog
                open={createDialogOpen}
                onClose={() => {
                setCreateDialogOpen(false);
            }}
                onSave={async (newUser) => {
                    try {
                        console.log("Create User Request:", newUser);
                        await usersService.createUser(newUser);

                        await queryClient.invalidateQueries({
                        queryKey: ["users"],
                    });

                    setCreateDialogOpen(false);
                } catch (error) {
                    console.error(error);
                }
            }}
        />
            <UserDetailsDialog
                open={dialogOpen}
                user={selectedUser}
                onClose={() => {
                setDialogOpen(false);
                setSelectedUser(null);
            }}
        />

            <UserEditDialog
            open={editDialogOpen}
            user={editUser}
            onClose={() => {
            setEditDialogOpen(false);
            setEditUser(null);
        }}
           onSave={async (updatedUser) => {
            try {
        await usersService.updateUser(
            updatedUser.user_id,
            updatedUser,
        );

        setEditDialogOpen(false);
        setEditUser(null);

        await queryClient.invalidateQueries({
            queryKey: ["users"],
        });
        } catch (error) {
        console.error(error);
    }
}}
    />
 
            </Container>
        );
};

UsersPage.displayName = "UsersPage";

export default memo(UsersPage);
