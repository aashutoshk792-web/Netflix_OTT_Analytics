from datetime import date
from datetime import datetime

from pydantic import BaseModel
from pydantic import ConfigDict
from pydantic import EmailStr
from pydantic import Field


class UserBase(BaseModel):

    name: str = Field(
        ...,
        min_length=2,
        max_length=255
    )

    email: EmailStr

    age: int = Field(
        ...,
        ge=1,
        le=120
    )

    gender: str

    country: str

    signup_date: date


class UserCreate(UserBase):

    password: str = Field(
        ...,
        min_length=8
    )


class UserUpdate(BaseModel):

    name: str | None = None

    age: int | None = None

    gender: str | None = None

    country: str | None = None

    is_active: bool | None = None


class UserResponse(UserBase):

    user_id: int

    role: str

    is_active: bool

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )