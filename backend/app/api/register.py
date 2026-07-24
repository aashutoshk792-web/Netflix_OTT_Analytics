from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.register_schema import (
    RegisterRequest,
    RegisterResponse
)

from app.services.register_service import (
    RegisterService
)

router = APIRouter(
    prefix="/register",
    tags=["Registration"]
)


@router.post(
    "/",
    response_model=RegisterResponse,
    summary="Register New User"
)
def register_user(
    user_data: RegisterRequest,
    db: Session = Depends(get_db)
):

    return RegisterService.register_user(
        db=db,
        user_data=user_data
    )