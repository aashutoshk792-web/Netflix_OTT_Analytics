from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.audit_log_model import AuditLog

from app.core.logger import logger


class AuditLogService:

    @staticmethod
    def create_log(
        db: Session,
        action: str,
        endpoint: str,
        method: str,
        user_id: int | None = None
    ):

        try:

            audit_log = AuditLog(
                user_id=user_id,
                action=action,
                endpoint=endpoint,
                method=method
            )

            db.add(audit_log)

            db.commit()

            db.refresh(audit_log)

            logger.info(
                f"Audit Log Created | "
                f"user_id={user_id} | "
                f"action={action} | "
                f"endpoint={endpoint}"
            )

            return audit_log

        except SQLAlchemyError as exc:

            db.rollback()

            logger.error(
                f"Audit Log Failed | "
                f"error={str(exc)}"
            )

            raise

    @staticmethod
    def get_logs(
        db: Session,
        limit: int = 100
    ):

        return (
            db.query(AuditLog)
            .order_by(
                AuditLog.timestamp.desc()
            )
            .limit(limit)
            .all()
        )