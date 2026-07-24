from fastapi import Query


class PaginationParams:

    MAX_PAGE_SIZE = 100

    def __init__(
        self,
        page: int = Query(
            default=1,
            ge=1,
            description="Page number"
        ),
        size: int = Query(
            default=20,
            ge=1,
            le=MAX_PAGE_SIZE,
            description="Records per page"
        )
    ):
        self.page = page
        self.size = size

    @property
    def offset(self) -> int:
        return (self.page - 1) * self.size

    @property
    def limit(self) -> int:
        return self.size