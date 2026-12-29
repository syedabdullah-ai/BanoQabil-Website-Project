# BanoQabil Demo — unofficial student portfolio project

A React educational portal demonstrating a Firebase-backed public fictional course/campus catalog, sample account registration, role restriction and owner approval. This project is not affiliated with or operated by Bano Qabil, and is not a real admissions service. Do not enter student records, real phone numbers, addresses, date of birth or identity documents. Use a test-only email and alias.

## Owned Firebase setup (required for working registration)
1. In a new Firebase project under your own account, stay on Spark, register a web app, enable **Email/Password** Authentication, create the default Cloud Firestore database in production mode, and publish the supplied `firestore.rules`. Do not use the old shared project.
2. Copy `.env.example` to `.env` locally, and add the new Web app configuration. For Netlify, set the same `REACT_APP_FIREBASE_*` variables in site build environment settings. These are public web app identifiers; never put Firebase Admin service-account credentials into a browser build or this repository. Without the required four values, the UI shows sample-only catalog and disables registration.
3. Seed only `src/firebase/demoCatalog.json` into the new project's Firestore. The console owner can create documents under `courses` and `campuses` using the IDs and fields in that JSON; to add an entry, use a new ID and the same field types. They are publicly readable, so never store private information in either collection. Courses need `active: true` to appear.
4. Alternative authorized local seed: `node scripts/seed-catalog.cjs YOUR_NEW_PROJECT_ID` with owner Application Default Credentials (ADC configured locally with approved project access). It creates missing fictional catalog documents and preserves existing records. Never point it at someone else's database. No public/client catalog writes.
5. For a new test signup, registration saves `users/{uid}` with alias, selected course, fixed student role and `status: "pending"`. Review that one test profile and change status to `success` through the authenticated Firebase project owner's console. The browser cannot self-approve accounts, modify roles, list all users or update catalogs. The owner can delete the test Authentication account/profile via the console after testing.
6. Build and deploy the existing Netlify site only after testing. No server-side Firebase keys are needed. The old chatbot's private user lookup is removed; the visible widget is a local, non-AI demo helper.

## Local build
```bash
npm ci
npm start
npm run build
```
The SPA redirects file is included for Netlify deep links. Firebase config is injected at build time; rebuild after changing it.

## Security verification (local emulator only)
Install test tooling locally as needed (do not publish credentials), then run:
```bash
npm install --no-save --package-lock=false @firebase/rules-unit-testing firebase-tools
npx firebase emulators:exec --project demo-banoqabil-portfolio --only firestore "node scripts/rules-test.cjs"
```
This exercises guest catalog access, owner-only profile creation and read, denial of cross-account reads, unauthorized catalog writes, privilege escalation and unexpected personal fields. Only the emulator's disabled-rules fixture simulates an owner's approval.

Manual smoke test in a new project's test environment: verify 6 sample course cards and 3 campus cards; search/filter; navigate Enroll → preselected course; signup a fictitious alias with a test-only email/password; verify pending status and rejection for login/dashboard; approve only the test profile in the owner console; sign in, check selected course on dashboard and reload; sign out and remove the test account and profile. Clear sample-only warning by configuring and seeding the new project, not by relaxing rules. If a failure leaves an incomplete Auth account, inspect and remove it through the owner's console before retry.

## Scope
No real admission or student record import. No migration from a former collaborator's Firebase project. No paid hosting services required for the prototype within Firebase/Netlify free usage quotas.
