# Attend: XAMPP + Supabase

XAMPP serves the app locally. Supabase provides authentication and the PostgreSQL database.

## Set up the database

1. Open the [Attend Supabase SQL Editor](https://supabase.com/dashboard/project/bikowfriwzkdydigzhhx/sql/new).
2. Open `supabase-setup.sql` in this folder, copy all of it into the SQL Editor, and click **Run**.
   This creates or updates the tables, security policies, private certificate storage, and account fields. It also prepares linked student records, eight scheduled sections with 30 students each, sample clinic requests, and consecutive-absence examples. The schema includes private Clinic certificate deliveries and linked-student access. The student and course names use regular IDs and titles; re-running the script does not duplicate attendance, enrollments, or roster rows.
3. Deploy the account-creation Edge Function from this folder:
   ```powershell
   npx supabase login
   npx supabase link --project-ref bikowfriwzkdydigzhhx
   npx supabase functions deploy admin-create-user --project-ref bikowfriwzkdydigzhhx
   ```
   The function verifies the caller's Supabase session and active Administrator role itself, so leave **Verify JWT with legacy secret** off for this function. It uses Supabase's server-side `SUPABASE_SERVICE_ROLE_KEY`; the key must never be copied into frontend files or shared in chat.
4. In Supabase, go to **Authentication → Users** and create the six role accounts if they do not already exist. The login aliases map to `admin@chmsu.edu`, `dean@chmsu.edu`, `teacher@chmsu.edu`, `student@chmsu.edu`, `clinic@chmsu.edu`, and `parent@chmsu.edu`.
5. To create another login, sign in as an Administrator, open **User Accounts → Add user account**, choose **Create a new login**, and enter a temporary password. Attend creates the Supabase Auth account and assigns its profile role. The account owner can later change that password from their account menu → **Settings**. To keep using an Auth account created elsewhere, choose **Assign a role to an existing login**.
6. To use Student or Parent features, add real student records, set each student's **ID number** in **User Accounts** to the matching `students.student_number`, and link parents to students in `parent_students`.
7. In XAMPP Control Panel, start **Apache**. MySQL is not needed by this Supabase-backed app.
8. Make sure `index.html`, `styles.css`, `app.js`, and `supabase-config.js` are in `C:\xampp\htdocs\attendance-system`, then open [http://localhost/attendance-system/](http://localhost/attendance-system/).

The Supabase URL and publishable key in `supabase-config.js` are intended for browser use. Row-level security protects database records. **Never add a Supabase `service_role` or secret key to frontend files.**

## Authentication and data storage

The app always uses the Supabase project configured in `supabase-config.js`, including when opened with `?demo=1`. The six role aliases (`admin`, `dean`, `teacher`, `clinic`, `student`, `parent`) authenticate against their matching Supabase Auth users, and all role actions use the configured Supabase database and storage. The role is read from the protected `profiles` record.

For an explicitly local-only preview with no Supabase sign-in or writes, open `http://localhost/attendance-system/?demo=1&offline=1`. This mode is only enabled on `localhost`, uses preloaded in-memory records and the role credentials shown on the login screen, and discards changes when reloaded. These preview records are not sent to Supabase.

In Supabase mode, the login accepts short names (`admin`, `dean`, `teacher`, `student`, `clinic`, `parent`) and maps them to their matching `@chmsu.edu` addresses. Accounts created in Attend use the temporary password entered by the Administrator. Account owners can change it by opening their account menu and choosing **Settings**; the current password is verified before Supabase updates it. Administrators can edit usernames and optional ID numbers in **User Accounts**.

Attendance, course, certificate, clinic enquiry, student alert acknowledgement, parent acknowledgement, and intervention changes are saved to Supabase when the matching tables and policies from `supabase-setup.sql` have been applied. In-app notifications are delivered to linked parents and instructors when attendance is acknowledged, and to instructors after the Dean sends a dropout-risk slip. Notifications are not sent by email or push service.

## Notes

- Sign in using the email and password created in Supabase Auth, or use one of the configured role aliases. The setup script assigns the six configured emails their matching roles. The app reads the role from the protected `profiles` table; the login screen does not let users choose their role.
- Administrators can create new Auth accounts from **User Accounts → Add user account**, or assign a role to an existing Auth account. Parent access still requires rows in `parent_students`.
- The parent page and user list read Supabase data. Some campus-wide analytics remain reference metrics.
- The **Dean / Program Chair** manages course schedules, sections, assigned instructors, and student rosters from **Course Schedules**. Administrators can also manage these schedules. Instructors see only their assigned classes and use **Class Attendance** to record attendance; they cannot create or change schedules or rosters. Records are stored in `course_attendance`; add student records and enroll them in a course before taking attendance.
- The Administrator does not have a live-attendance page. The Dean's **Student Records** page has selectable Student, Faculty / Instructor, and Course filters. Dean **Alerts** lists the first, second, and third consecutive absences in recorded class meetings; acknowledgement notifies linked parents. A dropout-risk slip is available for an acknowledged third absence and notifies the assigned instructor.
- The Clinic **Student Records** page shows request totals, checkups needing follow-up, certificates delivered, and a searchable clinic-request table. The **Alerts** page shows pending requests and in-app notifications. **Medical Certificates** lets Clinic staff select an open request, upload its signed PDF (up to 10 MB), and optionally include a note; delivery resolves the request and notifies the linked student. Delivered PDFs stay private in Supabase Storage and are downloadable from the student's clinic-request history.
- Students can submit a PDF/JPG/PNG external-clinic certificate for an absent or late **course attendance** record. Enter the clinic name; the Dean acknowledges it first, then the assigned instructor acknowledges it to mark that class attendance Excused. General daily attendance has no subject instructor and is not eligible for this review flow. Files remain private in Supabase Storage.
- Parents can acknowledge linked absences/lateness; the acknowledgement notifies the Dean and the subject instructor. Instructors can record interventions. Run the updated SQL script before using these features with real accounts.
- Students have a personal dashboard, attendance history and CSV export, absence/late alerts with acknowledgement, medical-certificate submission/history, and private clinic enquiries. A student account must be linked by ID number before these records load. The University Clinic can review and respond to enquiries.
- Existing records in the old XAMPP MySQL database are **not** migrated to Supabase by this setup script.
- Keep student information in an institution-approved environment; this local XAMPP deployment is for development only.
