import json
from typing import Any, Optional

import redis
from redis.connection import ConnectionPool

from app.core.config import settings
from app.core.logger import logger


class RedisManager:

    _instance = None

    def __new__(cls):

        if cls._instance is None:
            cls._instance = super().__new__(cls)

        return cls._instance

    def __init__(self):

        if hasattr(self, "_initialized"):
            return

        self.pool = ConnectionPool(
            host=settings.REDIS_HOST,
            port=settings.REDIS_PORT,
            db=settings.REDIS_DB,
            decode_responses=True,
            max_connections=20,
            socket_connect_timeout=5,
            socket_timeout=5
        )

        self.client = redis.Redis(
            connection_pool=self.pool
        )

        self._initialized = True

    # =====================================
    # HEALTH CHECK
    # =====================================

    def ping(self) -> bool:

        try:

            return self.client.ping()

        except Exception as e:

            logger.error(
                f"Redis Ping Failed: {e}"
            )

            return False

    # =====================================
    # GET
    # =====================================

    def get(
        self,
        key: str
    ) -> Optional[Any]:

        try:

            data = self.client.get(key)

            if not data:
                return None

            return json.loads(data)

        except Exception as e:

            logger.error(
                f"Redis GET Failed: {e}"
            )

            return None

    # =====================================
    # SET
    # =====================================

    def set(
        self,
        key: str,
        value: Any,
        ttl: int = None
    ) -> bool:

        try:

            ttl = (
                ttl
                or settings.REDIS_CACHE_EXPIRE
            )

            self.client.set(
                key,
                json.dumps(value),
                ex=ttl
            )

            return True

        except Exception as e:

            logger.error(
                f"Redis SET Failed: {e}"
            )

            return False

    # =====================================
    # DELETE
    # =====================================

    def delete(
        self,
        key: str
    ) -> bool:

        try:

            self.client.delete(key)

            return True

        except Exception as e:

            logger.error(
                f"Redis DELETE Failed: {e}"
            )

            return False

    # =====================================
    # EXISTS
    # =====================================

    def exists(
        self,
        key: str
    ) -> bool:

        try:

            return bool(
                self.client.exists(key)
            )

        except Exception as e:

            logger.error(
                f"Redis EXISTS Failed: {e}"
            )

            return False

    # =====================================
    # CLEAR SINGLE PREFIX
    # =====================================

    def clear_prefix(
        self,
        prefix: str
    ):

        try:

            keys = self.client.keys(
                f"{prefix}*"
            )

            if keys:
                self.client.delete(*keys)

        except Exception as e:

            logger.error(
                f"Redis Prefix Delete Failed: {e}"
            )

    # =====================================
    # FLUSH ALL CACHE
    # =====================================

    def flush_cache(self):

        try:

            self.client.flushdb()

        except Exception as e:

            logger.error(
                f"Redis Flush Failed: {e}"
            )


redis_manager = RedisManager()

redis_client = redis_manager.client