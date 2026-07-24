from fastapi import Request
from fastapi.responses import JSONResponse

from starlette import status


class APIException(Exception):

    def __init__(
        self,
        message: str,
        error_code: str = "API_ERROR"
    ):
        self.message = message
        self.error_code = error_code


async def api_exception_handler(
    request: Request,
    exc: APIException
):

    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "success": False,
            "message": exc.message,
            "error_code": exc.error_code
        }
    )


async def generic_exception_handler(
    request: Request,
    exc: Exception
):

    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Internal Server Error",
            "error_code": "SERVER_ERROR"
        }
    )