# Recorderpower — School Intelligence

School record-keeping software for principals, staff, students, and parents.

## Run locally

Install dependencies with `npm install`. Configure the PostgreSQL settings in `.env`, then start the API with `node server/server.js` and the frontend with `npm run dev`.

The frontend is served at `http://localhost:5173`, and the API at `http://localhost:5000`.

## Initial principal account

Before starting the server with a new, empty database, set `INITIAL_PRINCIPAL_PASSWORD` in the server environment to a unique password of at least 12 characters. The first principal sign-in must change that password. Never put this value in a `VITE_` variable or expose it in the frontend.
This setting only seeds a principal when the database has no users; changing it later does not reset an existing account's password.

On the first server startup, `INITIAL_SCHOOL_NAME` and `INITIAL_SCHOOL_SLUG` may optionally set the initial school's display name and subdomain slug. The slug must contain lowercase letters, numbers, and single hyphens only. These values seed the school registry; subdomain routing and tenant isolation are not yet enabled, so do not onboard additional schools yet.

### Smart Lectures isolated pilot

Use only a new, dedicated PostgreSQL database for this pilot. Do not point these settings at the existing development database. For the first startup of the empty pilot database, configure:

```env
DB_NAME=smart_lectures_pilot
INITIAL_SCHOOL_NAME=SMART LECTURES
INITIAL_SCHOOL_SLUG=smart-lectures
INITIAL_SCHOOL_ADDRESS="Km 5 Benin-Auchi Expressway, opposite Total Filling Station, Eyean Community"
INITIAL_CLASS_NAMES=["WAEC/SSCE","JAMB"]
INITIAL_PRINCIPAL_PASSWORD=replace-with-a-unique-password-of-at-least-12-characters
```

Create the `smart_lectures_pilot` database before starting the API. Keep the principal password and database credentials private in `.env`. Run `npm run pilot` to start the API with the isolated pilot database and school configuration; the script never changes the database selected by the normal `node server/server.js` command. The class list and school details are initial seed values for an empty database; they do not rename or remove records in an existing database. Subjects are intentionally not preloaded yet; add the agreed SSCE/JAMB subjects later from **Classes & Subjects**. The slug is stored as setup metadata only—subdomain routing and full tenant isolation are still pending, so this is not yet a production multi-school deployment.

### Render test deployment

The root `render.yaml` defines a GitHub-connected Render Blueprint with a separate PostgreSQL database, API service, and static frontend. In Render, create a new Blueprint from this repository and select `render.yaml`. Set a new, unique `INITIAL_PRINCIPAL_PASSWORD` when prompted; Render generates `SESSION_SECRET` and connects the services using private environment variables. Do not copy local `.env` values into GitHub or the deployment.

The Blueprint uses Render's free database tier for a disposable test, which may expire after the provider's free retention period. Use dummy data only, export anything you need to keep, and select a persistent paid database before storing real school records. School-subdomain routing and complete tenant isolation are not implemented, so this is a single-school test deployment only.

Before deploying, rotate any credentials that were ever committed in earlier versions of `.env.example`; removing a secret from the current file does not remove it from Git history. Use fresh private values in Render, and never commit `.env`.

Signed-in users can change their password from their workspace. Accounts issued by an administrator must change their temporary password at first sign-in. Password-reset requests are recorded in the database; until an administrator review and delivery workflow is configured, users should contact the school administrator through the school's usual channel.

## Parent fee payments

Parent checkout uses Paystack. Configure `PAYSTACK_SECRET_KEY` in the server environment and set `APP_URL` to the public frontend origin used for the payment return URL. Keep the secret key on the server; never expose it through a `VITE_` variable. Without a key, parent checkout is disabled.
