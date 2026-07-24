from datetime import datetime, timedelta, UTC

from jose import jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.exceptions import APIException
from app.core.logger import logger
from app.models.user_model import User


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


class AuthService:
    """
    Enterprise Authentication Service

    Responsibilities
    ----------------
    - Password Hashing
    - Password Verification
    - User Authentication
    - JWT Access Token
    - JWT Refresh Token
    """

    def __init__(self, db: Session):
        self.db = db

        logger.info(
            "AuthService initialized."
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

    # ==========================================
    # AUTHENTICATE USER
    # ==========================================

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

        if user is None:
            raise APIException(
                message="Invalid email or password.",
                error_code="INVALID_CREDENTIALS"
            )

        if not self.verify_password(
            password,
            user.hashed_password
        ):
            raise APIException(
                message="Invalid email or password.",
                error_code="INVALID_CREDENTIALS"
            )

        if not user.is_active:
            raise APIException(
                message="User account is disabled.",
                error_code="USER_DISABLED"
            )

        return user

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

        return jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM
        )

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

    # ==========================================
    # LOGIN
    # ==========================================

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
            "expires_in": (
                settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
            ),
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

        try:

            payload = jwt.decode(
                refresh_token,
                settings.SECRET_KEY,
                algorithms=[settings.ALGORITHM]
            )

        except Exception:

            raise APIException(
                message="Invalid refresh token.",
                error_code="INVALID_REFRESH_TOKEN"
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

        if user is None:

            raise APIException(
                message="User not found.",
                error_code="USER_NOT_FOUND"
            )

        new_access_token = self.generate_access_token(
            user
        )

        return {
            "access_token": new_access_token,
            "token_type": "bearer"
        }

    # ==========================================
    # GET CURRENT USER
    # ==========================================

    def get_current_user(
        self,
        user_id: int
    ) -> User:

        user = (
            self.db.query(User)
            .filter(User.user_id == user_id)
            .first()
        )

        if user is None:

            raise APIException(
                message="User not found.",
                error_code="USER_NOT_FOUND"
            )

        return user

    # ==========================================
    # LOGOUT
    # ==========================================

    def logout(
        self,
        user: User
    ) -> dict:

        logger.info(
            f"User Logout: {user.email}"
        )

        return {
            "success": True,
            "message": "Logout successful."
        }