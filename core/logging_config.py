import json
import logging
import sys
from datetime import datetime, timezone
import os
from logging .handlers import RotatingFileHandler


class StructuredFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        log_payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        
        if hasattr(record, "extra_data") and isinstance(record.extra_data, dict):
            log_payload.update(record.extra_data)

        if record.exc_info:
            log_payload["exception"] = self.formatException(record.exc_info)

        return json.dumps(log_payload)


def setup_logging() -> logging.Logger:
    #1 Ensure the log directory exists
    log_dir = "logs"
    os.makedirs(log_dir, exist_ok=True)
    log_file_path = os.path.join(log_dir, "app.log")

    logger = logging.getLogger("emp_mgmt")
    logger.setLevel(logging.INFO)

    if not logger.handlers:
       formatter = StructuredFormatter()

        # 2. Console handler (terminal output)
       console_handler = logging.StreamHandler(sys.stdout)
       console_handler.setFormatter(formatter)

        # 3. Rotating file handler (saves to logs/app.log, max 5MB per file, keeps 5 backups)
       file_handler = RotatingFileHandler(
            log_file_path,
            maxBytes=5 * 1024 * 1024, 
            backupCount=5,
            encoding="utf-8",
        )
       file_handler.setFormatter(formatter)

       logger.addHandler(console_handler)
       logger.addHandler(file_handler)

    logger.propagate = False
    return logger


logger = setup_logging()