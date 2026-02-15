#!/bin/bash

# Configuration
CONTAINER_NAME="masjid_postgres_prod"
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/db_backup_$TIMESTAMP.sql"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Keep only last 7 days of backups
find $BACKUP_DIR -type f -name "*.sql" -mtime +7 -delete

# Perform backup
echo "Backing up database..."
docker exec -t $CONTAINER_NAME pg_dumpall -c -U postgres > $BACKUP_FILE

# Check result
if [ $? -eq 0 ]; then
  echo "Backup successful: $BACKUP_FILE"
  # Compress
  gzip $BACKUP_FILE
  echo "Compressed to: $BACKUP_FILE.gz"
else
  echo "Backup failed!"
  exit 1
fi
