from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class LoginInput(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(data: LoginInput):

    # Demo credentials
    if (
        data.email == "admin@gmail.com"
        and
        data.password == "admin123"
    ):

        return {
            "success": True,
            "token": "admin-token"
        }

    return {
        "success": False
    }