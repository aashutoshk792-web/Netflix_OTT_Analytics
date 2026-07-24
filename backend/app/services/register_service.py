from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.user_model import User
from app.schemas.register_schema import (
    RegisterRequest,
    RegisterResponse
)

from app.security.password_handler import PasswordHandler

from app.core.logger import logger
from app.core.exceptions import APIException


class RegisterService:

    @staticmethod
    def register_user(
        db: Session,
        user_data: RegisterRequest
    ) -> RegisterResponse:

        email = user_data.email.strip().lower()

        existing_user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if existing_user:

            logger.warning(
                f"Registration failed. Email already exists: {email}"
            )

            raise APIException(
                message="Email already registered.",
                error_code="EMAIL_ALREADY_EXISTS"
            )

        try:

            hashed_password = PasswordHandler.hash_password(
                user_data.password
            )

            new_user = User(
                name=user_data.name.strip(),
                email=email,
                hashed_password=hashed_password,
                age=user_data.age,
                gender=user_data.gender,
                country=user_data.country,
                role="USER",
                is_active=True
            )

            db.add(new_user)
            db.commit()
            db.refresh(new_user)

            logger.info(
                f"New user registered successfully: {email}"
            )

            return RegisterResponse(
                message="User Registered Successfully",
                email=new_user.email,
                role=new_user.role
            )

        except SQLAlchemyError as e:

            db.rollback()

            logger.exception(
                f"Database Error: {str(e)}"
            )

            raise APIException(
                message="Unable to register user.",
                error_code="DATABASE_ERROR"
            )

        except Exception as e:

            db.rollback()

            logger.exception(
                str(e)
            )

            raise APIException(
                message="Registration failed.",
                error_code="REGISTRATION_FAILED"
            )