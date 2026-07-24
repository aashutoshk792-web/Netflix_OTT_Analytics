from datetime import datetime, timedelta, UTC

from jose import jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.exceptions import APIException
from app.core.logger import logger
from app.models.user_model import User

from app.core.security import (
    verify_token,
    create_access_token
)


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


class AuthService:

    def __init__(self, db: Session):
        self.db = db

        logger.info(
            "AuthService initialized."
        )

    def __init__(self, db: Session):
        self.db = db

            def hash_password(
        self,
        password: str
    ) -> str:

        return pwd_context.hash(
            password
        )

    def verify_password(
        self,
        plain_password: str,
        hashed_password: str
    ) -> bool:

        return pwd_context.verify(
            plain_password,
            hashed_password
        )

    # ==========================================
    # PASSWORD HASHING
    # ==========================================

    def hash_password(
        self,
        password: str
    ) -> str:

        return pwd_context.hash(password)

    # ==========================================
    # PASSWORD VERIFICATION
    # ==========================================

    def verify_password(
        self,
        plain_password: str,
        hashed_password: str
    ) -> bool:

        return pwd_context.verify(
            plain_password,
            hashed_password
        )

        logger.info(
            "AuthService initialized."
        )

        pwd_context = CryptContext(
           schemes=["bcrypt"],
           deprecated="auto"
        )

            def generate_access_token(
        self,
        data: dict
    ) -> str:

        payload = data.copy()

        expire = datetime.now(UTC) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

        payload.update(
            {
                "exp": expire
            }
        )

        token = jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM
        )

        return token

            def authenticate_user(
        self,
        email: str,
        password: str
    ) -> User:

        user = (
            self.db.query(User)
            .filter(User.email == email)
            .first()
        )

        if not user:
            raise APIException(
                status_code=401,
                message="Invalid email or password."
            )

        if not self.verify_password(
            password,
            user.password
        ):
            raise APIException(
                status_code=401,
                message="Invalid email or password."
            )

        if not user.is_active:
            raise APIException(
                status_code=403,
                message="User account is disabled."
            )

        return user

            def login(
    self,
    email: str,
    password: str
) -> dict:

    user = self.authenticate_user(
        email=email,
        password=password
    )

    access_token = self.generate_access_token(
        user
    )

    refresh_token = self.generate_refresh_token(
        user
    )

    logger.info(
        f"User Login Successful: {user.email}"
    )

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "expires_in": settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        "user": {
            "id": user.user_id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }

    # ==========================================
    # GENERATE ACCESS TOKEN
    # ==========================================

    def generate_access_token(
        self,
        user: User
    ) -> str:

        expire = datetime.now(UTC) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

        payload = {
            "sub": str(user.user_id),
            "email": user.email,
            "role": user.role,
            "exp": expire
        }

    # ==========================================
    # GENERATE REFRESH TOKEN
    # ==========================================

    def generate_refresh_token(
        self,
        user: User
    ) -> str:

        expire = datetime.now(UTC) + timedelta(
            days=settings.REFRESH_TOKEN_EXPIRE_DAYS
        )

        payload = {
            "sub": str(user.user_id),
            "type": "refresh",
            "exp": expire
        }

        return jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM
        )

        return jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM
        )

        logger.info(
            f"User Login Successful: {user.email}"
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.user_id,
                "name": user.name,
                "email": user.email,
                "role": user.role
            }
        }

    # ==========================================
    # REFRESH ACCESS TOKEN
    # ==========================================

    def refresh_access_token(
        self,
        refresh_token: str
    ) -> dict:

        payload = verify_token(
            refresh_token
        )

        if payload.get("type") != "refresh":
            raise APIException(
                message="Invalid refresh token.",
                error_code="INVALID_REFRESH_TOKEN"
            )

        user = (
            self.db.query(User)
            .filter(
                User.user_id == int(payload["sub"])
            )
            .first()
        )

        if not user:
            raise APIException(
                message="User not found.",
                error_code="USER_NOT_FOUND"
            )

        new_access_token = create_access_token(
            {
                "sub": str(user.user_id),
                "email": user.email,
                "role": user.role
            }
        )

        return {
            "access_token": new_access_token,
            "token_type": "bearer"
        }