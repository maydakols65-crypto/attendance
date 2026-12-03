# Deploy Attend on Google Cloud

Cloud Run serves the static frontend. Supabase remains the authentication and database backend; the Supabase publishable key in `supabase-config.js` is designed to be public. Never deploy a Supabase service-role/secret key in the frontend.

## Free static hosting with Firebase Hosting

The app is deployed on Firebase Hosting's Spark plan:

- URL: https://project-680e3b44-b31a-48c9-a2b.web.app
- Google Cloud project: `project-680e3b44-b31a-48c9-a2b`

To publish frontend updates from `C:\Users\april\attendace`, run:

```powershell
npx --yes firebase-tools deploy --only hosting --project project-680e3b44-b31a-48c9-a2b --non-interactive
```

Firebase Hosting publishes the app files only; Supabase remains the backend. The hosting configuration excludes the SQL setup, documentation, and Cloud Run files.

## Cloud Run (requires billing)

## One-time setup

1. Make sure the Supabase schema and accounts are set up as described in `README-XAMPP.md`.
2. Install the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install), then open PowerShell in this project folder.
3. Sign in and select the Google Cloud project you want to use:

   ```powershell
   gcloud auth login
   gcloud projects list
   gcloud config set project YOUR_PROJECT_ID
   ```

4. Make sure billing is enabled for that project. Enable the services used for deployment:

   ```powershell
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

## Deploy

From `C:\Users\april\attendace`, run:

```powershell
gcloud run deploy attend-web --source . --region asia-southeast1 --allow-unauthenticated --max 2
```

Cloud Build builds the included Dockerfile; Docker does not need to be installed locally. The command prints the public HTTPS service URL when deployment finishes.

In Supabase, open **Authentication → URL Configuration** and set the service URL as the **Site URL**. If using email links or password recovery later, add the same URL to **Redirect URLs**.

## Costs and updates

Cloud Run may incur charges for requests, build artifacts, and network use; review Google Cloud pricing and set a budget before deployment. `--max 2` limits the number of running instances but is not a spending cap. To publish code updates, run the deploy command again from the project folder.
