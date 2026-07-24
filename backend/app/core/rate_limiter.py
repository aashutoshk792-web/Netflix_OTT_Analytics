from slowapi import Limiter
from slowapi.util import get_remote_address

from app.core.logger import logger


class RateLimiter:

    def __init__(self):

        logger.info(
            "Initializing Rate Limiter..."
        )

        self.limiter = Limiter(
            key_func=get_remote_address,
            default_limits=[
                "200/minute"
            ]
        )

    def get_limiter(self):

        return self.limiter


rate_limiter = RateLimiter()

limiter = rate_limiter.get_limiter()