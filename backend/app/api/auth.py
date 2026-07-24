from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.auth_schema import (
    LoginRequest,
    RefreshTokenRequest
)
from app.services.auth_service import AuthService


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# ==========================================
# LOGIN
# ==========================================

@router.post("/login")
def login(
    request: LoginRequest,
    db: Session = Depends(get_db)
):

    auth_service = AuthService(db)

    return auth_service.login(
        email=request.email,
        password=request.password
    )


# ==========================================
# REFRESH TOKEN
# ==========================================

@router.post("/refresh")
def refresh_token(
    request: RefreshTokenRequest,
    db: Session = Depends(get_db)
):

    auth_service = AuthService(db)

    return auth_service.refresh_access_token(
        request.refresh_token
    )