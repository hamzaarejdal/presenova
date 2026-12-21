# Presenova — Docker bundle (deployment candidate)

## Services
- Frontend React/Vite served by Nginx: http://localhost:8081
- PHP 8.2 / Apache API: http://localhost:8080/api
- MariaDB 10.11: localhost:3307 (local administration only)

## First start
1. Install Docker Desktop and start its Linux/WSL2 engine.
2. Copy `.env.example` to `.env` (Windows PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`).
3. Replace `MYSQL_PASSWORD` and `MYSQL_ROOT_PASSWORD` with long unique values.
4. Run from this folder:

   ```bash
   docker compose up --build -d
   ```

5. Create the first administrator account interactively (no default password is shipped):

   ```bash
   docker compose exec backend php scripts/create_admin.php
   ```

6. Open http://localhost:8081 and sign in with the administrator credentials created in step 5.

The supplied SQL also includes sample Formateur and Responsable users with password hashes only. To set passwords for those accounts, run (use the email present in the SQL):

   ```bash
   docker compose exec backend php scripts/reset_account_password.php formateur@suptech.ma
   docker compose exec backend php scripts/reset_account_password.php resp@suptech.ma
   ```

To create a login for an existing trainee, sign in as admin and call `POST /api/stagiaires/creer_compte.php` with JSON `{ "stagiaire_id": 1, "email": "trainee@example.ma", "password": "a-unique-password-at-least-12-chars" }`. The API links the account to that trainee profile.

## Important database behavior
The SQL file is imported automatically only when the MariaDB data volume is empty. If you already initialized an older database, Docker will not overwrite it. Back up existing data before any reset. `docker compose down -v` permanently deletes the database and uploaded files.

## Current scope and honest verification status
This bundle contains the supplied schema, Docker configuration, PHP API, real session-based login/logout/session restore, role-filtered navigation, a trainee personal attendance-history view backed by the API, server-generated 15-minute session QR codes for Admin/Formateur, and trainee QR scanning through the protected API. It also adds an interactive first-admin creation script.

It is **not certified as production-ready or 100% complete**. The supplied React modules for attendance marking, justifications, statistics, trainee management and notifications still contain client-side/demo state and have not all been wired to their PHP endpoints. The QR generation/scanning workflow is connected to the supplied endpoints, but needs end-to-end camera and session testing in the target environment. Role-based navigation is only a UI convenience; PHP API authorization remains the security boundary. The provided API integration from the teacher (10,000 trainees) is not included because it has not been supplied.

Before real institutional deployment, finish endpoint-by-endpoint UI integration, test each role with dedicated accounts and representative records, review object-level authorization and upload validation, configure HTTPS and secure cookies behind a real domain, backups, monitoring and restore tests. Do not expose MariaDB publicly.

## Development
For Vite development outside Docker, set `VITE_API_BASE_URL` to `http://localhost:8080/api`; allow the Vite origin in `CORS_ALLOWED_ORIGINS`.
