"""Create the MySQL database, app user and tables by hand (alternative to `prisma migrate deploy`).

    pip install mysql-connector-python
    python scripts/create_db.py                      # local MySQL on port 3306
    python scripts/create_db.py --port 3307          # another instance

Logs in as an admin user (default root) and asks for the passwords; nothing is stored.
Tables come from prisma/migrations/*/migration.sql, and each file is recorded in
Prisma's own _prisma_migrations table, so later `prisma migrate deploy` runs still work.
Safe to run again: existing data is kept and applied migrations are skipped.
"""

import argparse
import getpass
import hashlib
import re
import sys
import uuid
from pathlib import Path

import mysql.connector

MIGRATIONS = Path(__file__).resolve().parent.parent / "prisma" / "migrations"

HISTORY_TABLE = """
CREATE TABLE IF NOT EXISTS `_prisma_migrations` (
    `id` VARCHAR(36) NOT NULL PRIMARY KEY,
    `checksum` VARCHAR(64) NOT NULL,
    `finished_at` DATETIME(3) NULL,
    `migration_name` VARCHAR(255) NOT NULL,
    `logs` TEXT NULL,
    `rolled_back_at` DATETIME(3) NULL,
    `started_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `applied_steps_count` INTEGER UNSIGNED NOT NULL DEFAULT 0
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
"""


def statements(sql: str) -> list[str]:
    """Split a Prisma migration file into single statements, dropping comment lines."""
    sql = "\n".join(line for line in sql.splitlines() if not line.lstrip().startswith("--"))
    return [s.strip() for s in re.split(r";\s*(?:\n|$)", sql) if s.strip()]


def main() -> None:
    parser = argparse.ArgumentParser(description="Create the website's MySQL database, user and tables.")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=3306)
    parser.add_argument("--admin", default="root", help="user allowed to create databases and users")
    parser.add_argument("--database", default="app_db")
    parser.add_argument("--app-user", default="app_user")
    parser.add_argument("--app-host", default="localhost", help="where the app connects from (%% = anywhere)")
    args = parser.parse_args()

    # Names cannot be sent as query parameters, so allow only safe characters.
    for name in (args.database, args.app_user):
        if not re.fullmatch(r"\w{1,32}", name, re.ASCII):
            sys.exit(f"Invalid name: {name!r} (use letters, numbers and _)")

    files = sorted(MIGRATIONS.glob("*/migration.sql"))
    if not files:
        sys.exit(f"No migrations found in {MIGRATIONS}")

    admin_password = getpass.getpass(f"Password for MySQL user {args.admin}: ")
    app_password = getpass.getpass(f"Password for {args.app_user} (as in DATABASE_URL): ")
    if not app_password:
        sys.exit("The app user needs a password.")

    server = {"host": args.host, "port": args.port}
    db = mysql.connector.connect(**server, user=args.admin, password=admin_password, autocommit=True)
    cur = db.cursor()

    cur.execute(
        f"CREATE DATABASE IF NOT EXISTS `{args.database}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    )
    account = (args.app_user, args.app_host)
    cur.execute("CREATE USER IF NOT EXISTS %s@%s IDENTIFIED BY %s", (*account, app_password))
    cur.execute(f"GRANT ALL PRIVILEGES ON `{args.database}`.* TO %s@%s", account)
    print(f"Database {args.database} and user {args.app_user}@{args.app_host} are ready.")

    cur.execute(f"USE `{args.database}`")
    cur.execute(HISTORY_TABLE)
    cur.execute(
        "SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL"
    )
    applied = {row[0] for row in cur.fetchall()}

    for file in files:
        name = file.parent.name
        if name in applied:
            print(f"  skipped (already applied): {name}")
            continue
        for statement in statements(file.read_text(encoding="utf-8")):
            cur.execute(statement)
        cur.execute(
            "INSERT INTO _prisma_migrations (id, checksum, finished_at, migration_name, applied_steps_count)"
            " VALUES (%s, %s, CURRENT_TIMESTAMP(3), %s, 1)",
            (str(uuid.uuid4()), hashlib.sha256(file.read_bytes()).hexdigest(), name),
        )
        print(f"  applied: {name}")

    cur.execute("SHOW TABLES")
    print("Tables:", ", ".join(row[0] for row in cur.fetchall()))
    db.close()

    # CREATE USER IF NOT EXISTS keeps an existing user's old password, so check the login.
    try:
        mysql.connector.connect(
            **server, user=args.app_user, password=app_password, database=args.database
        ).close()
    except mysql.connector.Error as error:
        sys.exit(
            f"Tables are ready, but {args.app_user} could not log in: {error}\n"
            "If the user already existed, its old password was kept. Change it as admin with:\n"
            f"  ALTER USER '{args.app_user}'@'{args.app_host}' IDENTIFIED BY 'new-password';"
        )
    print(f"Login as {args.app_user} works.")


if __name__ == "__main__":
    try:
        main()
    except mysql.connector.Error as error:
        sys.exit(f"MySQL error: {error}")
