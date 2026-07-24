from fastapi import Depends
from fastapi import HTTPException
from fastapi import status

from app.security.auth_dependencies import (
    get_current_user
)


class RoleChecker:

    def __init__(
        self,
        allowed_roles: list[str]
    ):
        self.allowed_roles = [
            role.upper()
            for role in allowed_roles
        ]

    def __call__(
        self,
        current_user=Depends(
            get_current_user
        )
    ):

        user_role = (
            current_user.role.upper()
        )

        if (
            user_role
            not in self.allowed_roles
        ):

            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=(
                    f"Role '{user_role}' "
                    f"is not allowed"
                )
            )

        return current_user


AdminOnly = RoleChecker(
    ["ADMIN"]
)

AnalystOnly = RoleChecker(
    [
        "ADMIN",
        "ANALYST"
    ]
)

UserOnly = RoleChecker(
    [
        "ADMIN",
        "ANALYST",
        "USER"
    ]
)