from datetime import datetime
from datetime import timedelta

from jose import jwt
from jose import JWTError


SECRET_KEY = "NETFLIX_OTT_ENTERPRISE_SECRET_KEY_2026"

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 30

REFRESH_TOKEN_EXPIRE_DAYS = 7


class JWTHandler:

    @staticmethod
    def create_access_token(data: dict):

        payload = data.copy()

        expire = (
            datetime.utcnow()
            + timedelta(
                minutes=ACCESS_TOKEN_EXPIRE_MINUTES
            )
        )

        payload.update(
            {
                "exp": expire,
                "token_type": "access"
            }
        )

        print("\n========== JWT CREATE ==========")
        print("CREATE SECRET =", SECRET_KEY)
        print("PAYLOAD =", payload)
        print("================================\n")

        return jwt.encode(
            payload,
            SECRET_KEY,
            algorithm=ALGORITHM
        )

    @staticmethod
    def create_refresh_token(data: dict):

        payload = data.copy()

        expire = (
            datetime.utcnow()
            + timedelta(
                days=REFRESH_TOKEN_EXPIRE_DAYS
            )
        )

        payload.update(
            {
                "exp": expire,
                "token_type": "refresh"
            }
        )

        return jwt.encode(
            payload,
            SECRET_KEY,
            algorithm=ALGORITHM
        )

    @staticmethod
    def verify_token(token: str):

        try:

            print("\n========== JWT VERIFY ==========")
            print("VERIFY SECRET =", SECRET_KEY)
            print("TOKEN RECEIVED =")
            print(token)

            payload = jwt.decode(
                token,
                SECRET_KEY,
                algorithms=[ALGORITHM]
            )

            print("PAYLOAD DECODED =")
            print(payload)
            print("========== SUCCESS ==========\n")

            return payload

        except JWTError as e:

            print("\n========== JWT ERROR ==========")
            print("VERIFY SECRET =", SECRET_KEY)
            print(str(e))
            print("========== FAILED ==========\n")

            return None