from pydantic import BaseModel, EmailStr
from typing import Optional


class RegisterRequest(BaseModel):

    name: str
    email: EmailStr
    password: str

    age: Optional[int] = None
    gender: Optional[str] = None
    country: Optional[str] = None


class RegisterResponse(BaseModel):

    message: str
    email: str
    role: str