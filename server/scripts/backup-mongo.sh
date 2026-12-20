#!/usr/bin/env sh
set -eu

if [ -z "${MONGODB_URI:-}" ]; then
  echo "MONGODB_URI is required" >&2
  exit 1
fi

BACKUP_DIR="${BACKUP_DIR:-./backups}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$BACKUP_DIR"
mongodump --uri="$MONGODB_URI" --archive="$BACKUP_DIR/mongo-$TIMESTAMP.archive" --gzip
echo "Backup created: $BACKUP_DIR/mongo-$TIMESTAMP.archive"
