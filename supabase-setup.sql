-- Attend Supabase schema. Run once in Supabase Dashboard > SQL Editor.
-- Safe to re-run: policies, functions and the roster below are idempotent.
-- Auth users and passwords must be created/managed in Supabase Authentication.
-- Login aliases map to these Auth emails: admin@chmsu.edu, dean@chmsu.edu,
-- teacher@chmsu.edu, student@chmsu.edu, clinic@chmsu.edu, parent@chmsu.edu.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  username text not null,
  id_number text,
  role text not null default 'Student'
    check (role in (
      'Administrator',
      'Dean / Program Chair',
      'Instructor',
      'University Clinic',
      'Student',
      'Parent / Guardian'
    )),
  status text not null default 'Active' check (status in ('Active', 'Suspended')),
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists id_number text;
update public.profiles
set username = lower(split_part(email, '@', 1))
where username is null or btrim(username) = '';
alter table public.profiles alter column username set not null;
create unique index if not exists profiles_username_ci_unique
  on public.profiles (lower(username));
create unique index if not exists profiles_id_number_ci_unique
  on public.profiles (lower(id_number))
  where id_number is not null and btrim(id_number) <> '';

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  student_number text not null unique,
  grade text not null,
  section text not null,
  program text not null default 'Information Systems'
);

alter table public.students add column if not exists program text not null default 'Information Systems';

create table if not exists public.parent_students (
  parent_user_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  primary key (parent_user_id, student_id)
);

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('Present', 'Late', 'Absent', 'Excused')),
  check_in time,
  unique (student_id, attendance_date)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references public.profiles (id) on delete cascade,
  course_code text not null,
  title text not null,
  schedule text not null,
  room text not null,
  section text not null,
  created_at timestamptz not null default now()
);

create index if not exists courses_instructor_idx
  on public.courses (instructor_id, course_code);

create table if not exists public.course_enrollments (
  course_id uuid not null references public.courses (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  primary key (course_id, student_id)
);

create table if not exists public.course_attendance (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('Present', 'Late', 'Absent', 'Excused')),
  check_in time,
  unique (course_id, student_id, attendance_date)
);

create index if not exists course_attendance_date_idx
  on public.course_attendance (attendance_date desc);
create index if not exists course_attendance_student_date_idx
  on public.course_attendance (student_id, attendance_date desc);

create table if not exists public.medical_certificates (
  id uuid primary key default gen_random_uuid(),
  course_attendance_id uuid not null references public.course_attendance (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  instructor_id uuid not null references public.profiles (id) on delete cascade,
  storage_path text not null unique,
  original_filename text not null,
  note text not null default '',
  status text not null default 'Pending'
    check (status in ('Pending', 'Validated', 'Returned', 'Query forwarded')),
  clinic_query text not null default '',
  validated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists medical_certificates_instructor_idx
  on public.medical_certificates (instructor_id, created_at desc);
create index if not exists medical_certificates_student_idx
  on public.medical_certificates (student_id, created_at desc);

alter table public.medical_certificates alter column course_attendance_id drop not null;
alter table public.medical_certificates alter column course_id drop not null;
alter table public.medical_certificates alter column instructor_id drop not null;
alter table public.medical_certificates add column if not exists attendance_record_id uuid references public.attendance_records (id) on delete cascade;
alter table public.medical_certificates add column if not exists submitted_by uuid references public.profiles (id) on delete cascade;
alter table public.medical_certificates add column if not exists clinic_name text not null default '';
alter table public.medical_certificates add column if not exists dean_acknowledged_by uuid references public.profiles (id) on delete set null;
alter table public.medical_certificates add column if not exists dean_acknowledged_at timestamptz;
alter table public.medical_certificates add column if not exists instructor_acknowledged_by uuid references public.profiles (id) on delete set null;
alter table public.medical_certificates add column if not exists instructor_acknowledged_at timestamptz;
update public.medical_certificates
set submitted_by = instructor_id
where submitted_by is null and instructor_id is not null;
alter table public.medical_certificates alter column submitted_by set default auth.uid();
alter table public.medical_certificates alter column submitted_by set not null;
alter table public.medical_certificates drop constraint if exists medical_certificates_attendance_source_check;
alter table public.medical_certificates
  add constraint medical_certificates_attendance_source_check
  check (num_nonnulls(attendance_record_id, course_attendance_id) = 1);
alter table public.medical_certificates drop constraint if exists medical_certificates_status_check;
alter table public.medical_certificates
  add constraint medical_certificates_status_check
  check (status in (
    'Pending',
    'Validated',
    'Returned',
    'Query forwarded',
    'Pending Dean Review',
    'Pending Instructor Acknowledgment',
    'Excused'
  ));

create table if not exists public.clinic_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text,
  student_id uuid not null references public.students (id) on delete cascade,
  subject text not null check (char_length(btrim(subject)) between 1 and 120),
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  status text not null default 'New' check (status in ('New', 'In review', 'Resolved')),
  response text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.clinic_requests add column if not exists request_code text;
create unique index if not exists clinic_requests_request_code_unique
  on public.clinic_requests (request_code)
  where request_code is not null;

create index if not exists clinic_requests_student_idx
  on public.clinic_requests (student_id, created_at desc);

create table if not exists public.clinic_deliverables (
  id uuid primary key default gen_random_uuid(),
  clinic_request_id uuid not null unique references public.clinic_requests (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  uploaded_by uuid not null references public.profiles (id),
  storage_path text not null unique,
  original_filename text not null check (char_length(btrim(original_filename)) between 1 and 255),
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists clinic_deliverables_student_idx
  on public.clinic_deliverables (student_id, created_at desc);

create table if not exists public.student_alert_acknowledgements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  attendance_record_id uuid references public.attendance_records (id) on delete cascade,
  course_attendance_id uuid references public.course_attendance (id) on delete cascade,
  acknowledged_at timestamptz not null default now(),
  check (num_nonnulls(attendance_record_id, course_attendance_id) = 1),
  unique (student_id, attendance_record_id),
  unique (student_id, course_attendance_id)
);

create table if not exists public.parent_acknowledgements (
  id uuid primary key default gen_random_uuid(),
  parent_user_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  attendance_record_id uuid references public.attendance_records (id) on delete cascade,
  course_attendance_id uuid references public.course_attendance (id) on delete cascade,
  acknowledged_at timestamptz not null default now(),
  check (num_nonnulls(attendance_record_id, course_attendance_id) = 1),
  unique (parent_user_id, attendance_record_id),
  unique (parent_user_id, course_attendance_id)
);

create table if not exists public.interventions (
  id uuid primary key default gen_random_uuid(),
  course_attendance_id uuid not null references public.course_attendance (id) on delete cascade,
  instructor_id uuid not null references public.profiles (id) on delete cascade,
  note text not null,
  created_at timestamptz not null default now()
);

create index if not exists interventions_instructor_idx
  on public.interventions (instructor_id, created_at desc);

create table if not exists public.dean_attendance_acknowledgements (
  id uuid primary key default gen_random_uuid(),
  course_attendance_id uuid not null unique references public.course_attendance (id) on delete cascade,
  dean_user_id uuid not null references public.profiles (id) on delete cascade,
  absence_streak smallint not null check (absence_streak between 1 and 3),
  acknowledged_at timestamptz not null default now(),
  dropout_slip_sent_at timestamptz
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_user_id uuid not null references public.profiles (id) on delete cascade,
  category text not null,
  title text not null,
  message text not null,
  student_id uuid references public.students (id) on delete cascade,
  course_id uuid references public.courses (id) on delete cascade,
  course_attendance_id uuid references public.course_attendance (id) on delete cascade,
  attendance_record_id uuid references public.attendance_records (id) on delete cascade,
  medical_certificate_id uuid references public.medical_certificates (id) on delete cascade,
  clinic_request_id uuid references public.clinic_requests (id) on delete cascade,
  dedupe_key text not null unique,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists notifications_recipient_created_idx
  on public.notifications (recipient_user_id, created_at desc);

create index if not exists attendance_records_date_idx
  on public.attendance_records (attendance_date desc);
create index if not exists attendance_records_student_date_idx
  on public.attendance_records (student_id, attendance_date desc);

create or replace view public.dean_attendance_alerts
with (security_invoker = true)
as
with grouped_attendance as (
  select
    ca.*,
    sum(case when ca.status = 'Absent' then 0 else 1 end) over (
      partition by ca.course_id, ca.student_id
      order by ca.attendance_date
      rows between unbounded preceding and current row
    ) as absence_group
  from public.course_attendance ca
),
streaks as (
  select
    grouped_attendance.*,
    row_number() over (
      partition by course_id, student_id, absence_group
      order by attendance_date
    )::smallint as absence_streak
  from grouped_attendance
  where status = 'Absent'
)
select
  streaks.id as course_attendance_id,
  streaks.student_id,
  s.name as student_name,
  s.student_number,
  streaks.course_id,
  c.course_code,
  c.title as course_title,
  c.instructor_id,
  coalesce(instructor.full_name, instructor.username) as instructor_name,
  streaks.attendance_date,
  streaks.absence_streak,
  acknowledgement.id as acknowledgement_id,
  acknowledgement.acknowledged_at,
  acknowledgement.dropout_slip_sent_at
from streaks
join public.students s on s.id = streaks.student_id
join public.courses c on c.id = streaks.course_id
join public.profiles instructor on instructor.id = c.instructor_id
left join public.dean_attendance_acknowledgements acknowledgement
  on acknowledgement.course_attendance_id = streaks.id
where streaks.absence_streak between 1 and 3;

create table if not exists public.user_preferences (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  alerts_enabled boolean not null default true,
  email_reports_enabled boolean not null default true,
  offline_sync_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

create or replace function public.current_app_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role from public.profiles p where p.id = (select auth.uid())
$$;

create or replace function public.current_student_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select s.id
  from public.profiles p
  join public.students s on s.student_number = p.id_number
  where p.id = (select auth.uid()) and p.role = 'Student'
  limit 1
$$;

create or replace function public.is_current_student_enrolled(target_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.course_enrollments ce
    where ce.course_id = target_course_id
      and ce.student_id = public.current_student_id()
  )
$$;

create or replace function public.deliver_clinic_certificate(
  p_request_id uuid,
  p_storage_path text,
  p_original_filename text,
  p_note text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  clinic_request public.clinic_requests%rowtype;
  deliverable_id uuid;
  path_prefix text;
  clean_note text := coalesce(p_note, '');
begin
  if auth.uid() is null or public.current_app_role() not in ('University Clinic', 'Administrator') then
    raise exception 'Only Clinic staff can deliver certificates.';
  end if;
  if p_original_filename is null
    or char_length(btrim(p_original_filename)) not between 1 and 255
    or lower(right(btrim(p_original_filename), 4)) <> '.pdf'
    or char_length(clean_note) > 500 then
    raise exception 'Provide a PDF filename and a message of at most 500 characters.';
  end if;

  select * into clinic_request
  from public.clinic_requests
  where id = p_request_id
  for update;
  if not found or clinic_request.status = 'Resolved' then
    raise exception 'This clinic request is no longer awaiting a certificate.';
  end if;
  if exists (
    select 1 from public.clinic_deliverables
    where clinic_request_id = clinic_request.id
  ) then
    raise exception 'A certificate has already been delivered for this request.';
  end if;

  path_prefix := auth.uid()::text || '/clinic-deliveries/' || clinic_request.id::text || '/';
  if p_storage_path is null or left(p_storage_path, char_length(path_prefix)) <> path_prefix then
    raise exception 'The uploaded file path is not valid for this request.';
  end if;
  if not exists (
    select 1 from storage.objects
    where bucket_id = 'medical-certificates' and name = p_storage_path
  ) then
    raise exception 'The uploaded certificate file was not found.';
  end if;

  insert into public.clinic_deliverables (
    clinic_request_id, student_id, uploaded_by, storage_path, original_filename, note
  ) values (
    clinic_request.id, clinic_request.student_id, auth.uid(), p_storage_path,
    btrim(p_original_filename), clean_note
  )
  returning id into deliverable_id;

  update public.clinic_requests
  set status = 'Resolved',
      response = 'Certificate delivered: ' || btrim(p_original_filename),
      updated_at = now()
  where id = clinic_request.id;

  return deliverable_id;
end;
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, username)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(
      nullif(lower(btrim(new.raw_user_meta_data ->> 'username')), ''),
      lower(split_part(new.email, '@', 1))
    )
  )
  on conflict (id) do update
    set email = excluded.email,
        username = coalesce(public.profiles.username, excluded.username);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

create or replace function public.sync_auth_user_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles set email = lower(new.email) where id = new.id;
  end if;
  if new.raw_user_meta_data ->> 'full_name' is distinct from old.raw_user_meta_data ->> 'full_name' then
    update public.profiles
    set full_name = coalesce(new.raw_user_meta_data ->> 'full_name', '')
    where id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of email, raw_user_meta_data on auth.users
  for each row execute procedure public.sync_auth_user_email();

create or replace function public.guard_profile_privileges()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  -- Trusted database roles can bootstrap accounts; app users need an Administrator role.
  if (
       new.role is distinct from old.role
       or new.status is distinct from old.status
       or new.username is distinct from old.username
       or new.id_number is distinct from old.id_number
     )
     and current_user not in ('postgres', 'service_role', 'supabase_admin')
     and coalesce(public.current_app_role(), '') <> 'Administrator' then
    raise exception 'Only an administrator can change profile username, ID number, role, or status';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role_and_status on public.profiles;
create trigger protect_profile_role_and_status
  before update on public.profiles
  for each row execute procedure public.guard_profile_privileges();

create or replace function public.enqueue_notification(
  target_user_id uuid,
  target_category text,
  target_title text,
  target_message text,
  target_student_id uuid,
  target_course_id uuid,
  target_course_attendance_id uuid,
  target_attendance_record_id uuid,
  target_certificate_id uuid,
  target_clinic_request_id uuid,
  target_dedupe_key text
)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.notifications (
    recipient_user_id, category, title, message, student_id, course_id,
    course_attendance_id, attendance_record_id, medical_certificate_id,
    clinic_request_id, dedupe_key
  )
  select
    target_user_id, target_category, target_title, target_message, target_student_id,
    target_course_id, target_course_attendance_id, target_attendance_record_id,
    target_certificate_id, target_clinic_request_id, target_dedupe_key
  where target_user_id is not null
    and target_dedupe_key is not null
  on conflict (dedupe_key) do nothing;
$$;

create or replace function public.notify_parent_acknowledgement()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  student_name text;
  attendance_date date;
  course_label text;
  parent_name text;
  recipient record;
  notification_course_id uuid;
begin
  select s.name,
    coalesce(ca.attendance_date, ar.attendance_date),
    coalesce(c.course_code || ' · ' || c.title, 'general attendance'),
    coalesce(p.full_name, p.username, 'A parent'),
    ca.course_id
  into student_name, attendance_date, course_label, parent_name, notification_course_id
  from public.students s
  left join public.course_attendance ca on ca.id = new.course_attendance_id
  left join public.courses c on c.id = ca.course_id
  left join public.attendance_records ar on ar.id = new.attendance_record_id
  left join public.profiles p on p.id = new.parent_user_id
  where s.id = new.student_id;

  for recipient in
    select p.id
    from public.profiles p
    where p.role = 'Dean / Program Chair' and p.status = 'Active'
  loop
    perform public.enqueue_notification(
      recipient.id, 'parent_attendance_acknowledged', 'Parent acknowledged attendance',
      format('%s acknowledged %s for %s on %s.',
        parent_name, student_name, course_label, coalesce(attendance_date::text, 'a recorded date')),
      new.student_id, notification_course_id, new.course_attendance_id, new.attendance_record_id,
      null, null, 'parent-ack-dean:' || new.id::text || ':' || recipient.id::text
    );
  end loop;

  if new.course_attendance_id is not null then
    for recipient in
      select c.instructor_id as id
      from public.course_attendance ca
      join public.courses c on c.id = ca.course_id
      where ca.id = new.course_attendance_id
    loop
      perform public.enqueue_notification(
        recipient.id, 'parent_attendance_acknowledged', 'Parent acknowledged attendance',
        format('%s acknowledged %s for %s on %s.',
          parent_name, student_name, course_label, coalesce(attendance_date::text, 'a recorded date')),
        new.student_id, notification_course_id, new.course_attendance_id, null,
        null, null, 'parent-ack-instructor:' || new.id::text || ':' || recipient.id::text
      );
    end loop;
  else
    for recipient in
      select distinct c.instructor_id as id
      from public.course_enrollments ce
      join public.courses c on c.id = ce.course_id
      where ce.student_id = new.student_id
    loop
      perform public.enqueue_notification(
        recipient.id, 'parent_attendance_acknowledged', 'Parent acknowledged attendance',
        format('%s acknowledged %s for %s on %s.',
          parent_name, student_name, course_label, coalesce(attendance_date::text, 'a recorded date')),
        new.student_id, null, null, new.attendance_record_id,
        null, null, 'parent-ack-instructor:' || new.id::text || ':' || recipient.id::text
      );
    end loop;
  end if;

  return new;
end;
$$;

drop trigger if exists parent_acknowledgement_notify_school on public.parent_acknowledgements;
create trigger parent_acknowledgement_notify_school
  after insert on public.parent_acknowledgements
  for each row execute procedure public.notify_parent_acknowledgement();

create or replace function public.notify_dean_attendance_acknowledgement()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  student_id uuid;
  student_name text;
  course_id uuid;
  course_label text;
  absence_date date;
  parent record;
begin
  select s.id, s.name, c.id, c.course_code || ' · ' || c.title, ca.attendance_date
  into student_id, student_name, course_id, course_label, absence_date
  from public.course_attendance ca
  join public.students s on s.id = ca.student_id
  join public.courses c on c.id = ca.course_id
  where ca.id = new.course_attendance_id;

  for parent in
    select ps.parent_user_id
    from public.parent_students ps
    where ps.student_id = student_id
  loop
    perform public.enqueue_notification(
      parent.parent_user_id, 'absence_acknowledged', 'Absence alert reviewed',
      format('The Dean reviewed %s consecutive absence%s for %s in %s on %s.',
        new.absence_streak,
        case when new.absence_streak = 1 then '' else 's' end,
        student_name, course_label, absence_date),
      student_id, course_id, new.course_attendance_id, null, null, null,
      'dean-ack-parent:' || new.id::text || ':' || parent.parent_user_id::text
    );
  end loop;
  return new;
end;
$$;

create or replace function public.notify_dropout_slip_sent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  student_id uuid;
  student_name text;
  course_id uuid;
  course_label text;
  instructor_id uuid;
begin
  if old.dropout_slip_sent_at is null and new.dropout_slip_sent_at is not null then
    select s.id, s.name, c.id, c.course_code || ' · ' || c.title, c.instructor_id
    into student_id, student_name, course_id, course_label, instructor_id
    from public.course_attendance ca
    join public.students s on s.id = ca.student_id
    join public.courses c on c.id = ca.course_id
    where ca.id = new.course_attendance_id;

    perform public.enqueue_notification(
      instructor_id, 'dropout_slip', 'Dropout-risk slip received',
      format('The Dean sent a dropout-risk slip for %s in %s after three consecutive recorded absences.',
        student_name, course_label),
      student_id, course_id, new.course_attendance_id, null, null, null,
      'dropout-slip:' || new.id::text || ':' || instructor_id::text
    );
  end if;
  return new;
end;
$$;

drop trigger if exists dean_attendance_acknowledgement_notify_parents on public.dean_attendance_acknowledgements;
create trigger dean_attendance_acknowledgement_notify_parents
  after insert on public.dean_attendance_acknowledgements
  for each row execute procedure public.notify_dean_attendance_acknowledgement();

drop trigger if exists dean_dropout_slip_notify_instructor on public.dean_attendance_acknowledgements;
create trigger dean_dropout_slip_notify_instructor
  after update of dropout_slip_sent_at on public.dean_attendance_acknowledgements
  for each row execute procedure public.notify_dropout_slip_sent();

create or replace function public.send_dropout_slip(target_acknowledgement_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.current_app_role() is distinct from 'Dean / Program Chair' then
    raise exception 'Only a Dean can send a dropout-risk slip.';
  end if;

  update public.dean_attendance_acknowledgements
  set dropout_slip_sent_at = now()
  where id = target_acknowledgement_id
    and dean_user_id = auth.uid()
    and absence_streak = 3
    and dropout_slip_sent_at is null;

  if found then
    return true;
  end if;
  if exists (
    select 1 from public.dean_attendance_acknowledgements
    where id = target_acknowledgement_id and dropout_slip_sent_at is not null
  ) then
    return false;
  end if;
  raise exception 'A dropout-risk slip is available only for an acknowledged three-absence alert.';
end;
$$;

create or replace function public.notify_clinic_request()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recipient record;
  student_name text;
begin
  select name into student_name from public.students where id = new.student_id;
  if tg_op = 'INSERT' then
    for recipient in
      select id from public.profiles
      where role = 'University Clinic' and status = 'Active'
    loop
      perform public.enqueue_notification(
        recipient.id, 'clinic_request', 'New clinic request',
        format('%s submitted a clinic request: %s.', student_name, new.subject),
        new.student_id, null, null, null, null, new.id,
        'clinic-request-new:' || new.id::text || ':' || recipient.id::text
      );
    end loop;
  elsif new.status is distinct from old.status or new.response is distinct from old.response then
    for recipient in
      select p.id
      from public.profiles p
      join public.students s on s.student_number = p.id_number
      where s.id = new.student_id and p.role = 'Student' and p.status = 'Active'
    loop
      perform public.enqueue_notification(
        recipient.id, 'clinic_request_update', 'Clinic request updated',
        format('The University Clinic updated your request “%s” to %s.',
          new.subject, new.status),
        new.student_id, null, null, null, null, new.id,
        'clinic-request-update:' || new.id::text || ':' || new.updated_at::text || ':' || recipient.id::text
      );
    end loop;
  end if;
  return new;
end;
$$;

drop trigger if exists clinic_request_notify on public.clinic_requests;
create trigger clinic_request_notify
  after insert or update of status, response on public.clinic_requests
  for each row execute procedure public.notify_clinic_request();

create or replace function public.notify_student_certificate_appeal()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recipient record;
  student_name text;
  course_label text;
begin
  if new.status = 'Pending Dean Review' and new.submitted_by <> new.instructor_id then
    select s.name, c.course_code || ' · ' || c.title
    into student_name, course_label
    from public.students s
    join public.courses c on c.id = new.course_id
    where s.id = new.student_id;

    for recipient in
      select id from public.profiles
      where role = 'Dean / Program Chair' and status = 'Active'
    loop
      perform public.enqueue_notification(
        recipient.id, 'medical_appeal', 'Medical certificate appeal needs review',
        format('%s submitted a certificate from %s for %s.',
          student_name, new.clinic_name, course_label),
        new.student_id, new.course_id, new.course_attendance_id, new.attendance_record_id,
        new.id, null,
        'medical-appeal-submitted:' || new.id::text || ':' || recipient.id::text
      );
    end loop;
  end if;
  return new;
end;
$$;

create or replace function public.notify_medical_appeal_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recipient record;
  student_name text;
  course_label text;
begin
  if old.status = 'Pending Dean Review' and new.status = 'Pending Instructor Acknowledgment' then
    select s.name, c.course_code || ' · ' || c.title
    into student_name, course_label
    from public.students s
    join public.courses c on c.id = new.course_id
    where s.id = new.student_id;

    perform public.enqueue_notification(
      new.instructor_id, 'medical_appeal_approved', 'Dean acknowledged a medical appeal',
      format('The Dean acknowledged %s’s medical certificate from %s for %s. Please review and acknowledge it.',
        student_name, new.clinic_name, course_label),
      new.student_id, new.course_id, new.course_attendance_id, new.attendance_record_id,
      new.id, null, 'medical-appeal-dean-approved:' || new.id::text
    );
  elsif old.status = 'Pending Instructor Acknowledgment' and new.status = 'Excused' then
    select s.name, c.course_code || ' · ' || c.title
    into student_name, course_label
    from public.students s
    join public.courses c on c.id = new.course_id
    where s.id = new.student_id;

    if new.course_attendance_id is not null then
      update public.course_attendance
      set status = 'Excused'
      where id = new.course_attendance_id
        and student_id = new.student_id
        and status in ('Absent', 'Late');
    elsif new.attendance_record_id is not null then
      update public.attendance_records
      set status = 'Excused'
      where id = new.attendance_record_id
        and student_id = new.student_id
        and status in ('Absent', 'Late');
    end if;
    if not found then
      raise exception 'The attendance record is no longer absent or late.';
    end if;

    for recipient in
      select p.id
      from public.profiles p
      join public.students s on s.student_number = p.id_number
      where s.id = new.student_id and p.role = 'Student' and p.status = 'Active'
    loop
      perform public.enqueue_notification(
        recipient.id, 'medical_appeal_excused', 'Attendance appeal approved',
        format('Your instructor acknowledged the Dean’s approval. %s for %s is now Excused.',
          student_name, course_label),
        new.student_id, new.course_id, new.course_attendance_id, new.attendance_record_id,
        new.id, null, 'medical-appeal-excused-student:' || new.id::text || ':' || recipient.id::text
      );
    end loop;

    for recipient in
      select id from public.profiles
      where role = 'Dean / Program Chair' and status = 'Active'
    loop
      perform public.enqueue_notification(
        recipient.id, 'medical_appeal_excused', 'Instructor acknowledged a medical appeal',
        format('%s is Excused for %s after instructor acknowledgement.',
          student_name, course_label),
        new.student_id, new.course_id, new.course_attendance_id, new.attendance_record_id,
        new.id, null, 'medical-appeal-excused-dean:' || new.id::text || ':' || recipient.id::text
      );
    end loop;
  end if;
  return new;
end;
$$;

drop trigger if exists student_certificate_appeal_notify_dean on public.medical_certificates;
create trigger student_certificate_appeal_notify_dean
  after insert on public.medical_certificates
  for each row execute procedure public.notify_student_certificate_appeal();

drop trigger if exists medical_appeal_status_notify on public.medical_certificates;
create trigger medical_appeal_status_notify
  after update of status on public.medical_certificates
  for each row execute procedure public.notify_medical_appeal_status();

create or replace function public.acknowledge_medical_appeal(target_certificate_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.current_app_role() is distinct from 'Dean / Program Chair' then
    raise exception 'Only a Dean can acknowledge a medical certificate appeal.';
  end if;

  update public.medical_certificates
  set status = 'Pending Instructor Acknowledgment',
      dean_acknowledged_by = auth.uid(),
      dean_acknowledged_at = now(),
      updated_at = now()
  where id = target_certificate_id
    and status = 'Pending Dean Review'
    and submitted_by <> instructor_id
    and course_attendance_id is not null
    and exists (
      select 1
      from public.course_attendance ca
      where ca.id = medical_certificates.course_attendance_id
        and ca.student_id = medical_certificates.student_id
        and ca.status in ('Absent', 'Late')
    );

  if not found then
    raise exception 'This appeal is no longer awaiting Dean review, or its attendance is no longer absent or late.';
  end if;
end;
$$;

revoke all on function public.enqueue_notification(uuid, text, text, text, uuid, uuid, uuid, uuid, uuid, uuid, text) from public, anon, authenticated;
revoke all on function public.notify_parent_acknowledgement() from public, anon, authenticated;
revoke all on function public.notify_dean_attendance_acknowledgement() from public, anon, authenticated;
revoke all on function public.notify_dropout_slip_sent() from public, anon, authenticated;
revoke all on function public.notify_clinic_request() from public, anon, authenticated;
revoke all on function public.notify_student_certificate_appeal() from public, anon, authenticated;
revoke all on function public.notify_medical_appeal_status() from public, anon, authenticated;
revoke all on function public.send_dropout_slip(uuid) from public, anon;
revoke all on function public.acknowledge_medical_appeal(uuid) from public, anon;
grant execute on function public.send_dropout_slip(uuid) to authenticated;
grant execute on function public.acknowledge_medical_appeal(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.parent_students enable row level security;
alter table public.attendance_records enable row level security;
alter table public.user_preferences enable row level security;
alter table public.courses enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.course_attendance enable row level security;
alter table public.medical_certificates enable row level security;
alter table public.parent_acknowledgements enable row level security;
alter table public.interventions enable row level security;
alter table public.clinic_requests enable row level security;
alter table public.clinic_deliverables enable row level security;
alter table public.student_alert_acknowledgements enable row level security;
alter table public.dean_attendance_acknowledgements enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "Profiles visible to owner and admins" on public.profiles;
drop policy if exists "Profiles visible to owners, admins, and dean instructor assignment" on public.profiles;
create policy "Profiles visible to owners, admins, and dean instructor assignment"
  on public.profiles for select to authenticated
  using (
    id = (select auth.uid())
    or (select public.current_app_role()) = 'Administrator'
    or (
      (select public.current_app_role()) = 'Dean / Program Chair'
      and role = 'Instructor'
    )
  );

drop policy if exists "Profiles editable by owner and admins" on public.profiles;
create policy "Profiles editable by owner and admins"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator')
  with check (id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator');

drop policy if exists "Students visible to linked parents and school staff" on public.students;
create policy "Students visible to linked parents and school staff"
  on public.students for select to authenticated
  using (
    exists (
      select 1 from public.parent_students ps
      where ps.student_id = students.id and ps.parent_user_id = (select auth.uid())
    )
    or (select public.current_app_role()) in (
      'Administrator', 'Dean / Program Chair', 'Instructor', 'University Clinic'
    )
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and p.id_number = students.student_number
    )
  );

drop policy if exists "Student records managed by administrators" on public.students;
create policy "Student records managed by administrators"
  on public.students for all to authenticated
  using ((select public.current_app_role()) = 'Administrator')
  with check ((select public.current_app_role()) = 'Administrator');

drop policy if exists "Parent links visible to linked parent and admins" on public.parent_students;
create policy "Parent links visible to linked parent and admins"
  on public.parent_students for select to authenticated
  using (parent_user_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator');

drop policy if exists "Parent links managed by administrators" on public.parent_students;
create policy "Parent links managed by administrators"
  on public.parent_students for all to authenticated
  using ((select public.current_app_role()) = 'Administrator')
  with check ((select public.current_app_role()) = 'Administrator');

drop policy if exists "Attendance visible to linked parents and school staff" on public.attendance_records;
create policy "Attendance visible to linked parents and school staff"
  on public.attendance_records for select to authenticated
  using (
    exists (
      select 1 from public.parent_students ps
      where ps.student_id = attendance_records.student_id and ps.parent_user_id = (select auth.uid())
    )
    or (select public.current_app_role()) in (
      'Administrator', 'Dean / Program Chair', 'Instructor', 'University Clinic'
    )
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and p.id_number = (
          select s.student_number from public.students s
          where s.id = attendance_records.student_id
        )
    )
  );

drop policy if exists "Attendance entered by authorized school staff" on public.attendance_records;
create policy "Attendance entered by authorized school staff"
  on public.attendance_records for insert to authenticated
  with check ((select public.current_app_role()) in ('Administrator', 'Instructor'));

drop policy if exists "Attendance updated by authorized school staff" on public.attendance_records;
create policy "Attendance updated by authorized school staff"
  on public.attendance_records for update to authenticated
  using ((select public.current_app_role()) in ('Administrator', 'Instructor'))
  with check ((select public.current_app_role()) in ('Administrator', 'Instructor'));

drop policy if exists "Attendance removed by administrators" on public.attendance_records;
create policy "Attendance removed by administrators"
  on public.attendance_records for delete to authenticated
  using ((select public.current_app_role()) = 'Administrator');

drop policy if exists "Courses visible to assigned instructors and school staff" on public.courses;
create policy "Courses visible to assigned instructors and school staff"
  on public.courses for select to authenticated
  using (
    instructor_id = (select auth.uid())
    or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair', 'University Clinic')
    or (select public.is_current_student_enrolled(courses.id))
  );

drop policy if exists "Courses created by instructors or administrators" on public.courses;
drop policy if exists "Courses created by school schedulers" on public.courses;
create policy "Courses created by school schedulers"
  on public.courses for insert to authenticated
  with check (
    (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair')
    and exists (
      select 1 from public.profiles p
      where p.id = courses.instructor_id
        and p.role = 'Instructor'
        and p.status = 'Active'
    )
  );

drop policy if exists "Courses updated by owner or administrators" on public.courses;
drop policy if exists "Courses updated by school schedulers" on public.courses;
create policy "Courses updated by school schedulers"
  on public.courses for update to authenticated
  using (
    (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair')
  )
  with check (
    (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair')
    and exists (
      select 1 from public.profiles p
      where p.id = courses.instructor_id
        and p.role = 'Instructor'
    )
  );

drop policy if exists "Courses deleted by administrators" on public.courses;
create policy "Courses deleted by administrators"
  on public.courses for delete to authenticated
  using ((select public.current_app_role()) = 'Administrator');

drop policy if exists "Course enrollments visible to course staff" on public.course_enrollments;
create policy "Course enrollments visible to course staff"
  on public.course_enrollments for select to authenticated
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_enrollments.course_id
        and (
          c.instructor_id = (select auth.uid())
          or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair', 'University Clinic')
        )
    )
    or course_enrollments.student_id = (select public.current_student_id())
  );

drop policy if exists "Course enrollments managed by course staff" on public.course_enrollments;
create policy "Course enrollments managed by course staff"
  on public.course_enrollments for all to authenticated
  using ((select public.current_app_role()) in ('Administrator', 'Dean / Program Chair'))
  with check ((select public.current_app_role()) in ('Administrator', 'Dean / Program Chair'));

drop policy if exists "Course attendance visible to course staff and linked parents" on public.course_attendance;
create policy "Course attendance visible to course staff and linked parents"
  on public.course_attendance for select to authenticated
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_attendance.course_id
        and (
          c.instructor_id = (select auth.uid())
          or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair', 'University Clinic')
        )
    )
    or exists (
      select 1 from public.parent_students ps
      where ps.student_id = course_attendance.student_id
        and ps.parent_user_id = (select auth.uid())
    )
    or exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = course_attendance.student_id
    )
  );

drop policy if exists "Course attendance recorded by instructors or administrators" on public.course_attendance;
create policy "Course attendance recorded by instructors or administrators"
  on public.course_attendance for insert to authenticated
  with check (
    exists (
      select 1 from public.courses c
      where c.id = course_attendance.course_id
        and (c.instructor_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator')
    )
  );

drop policy if exists "Course attendance updated by instructors or administrators" on public.course_attendance;
create policy "Course attendance updated by instructors or administrators"
  on public.course_attendance for update to authenticated
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_attendance.course_id
        and (c.instructor_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator')
    )
  )
  with check (
    exists (
      select 1 from public.courses c
      where c.id = course_attendance.course_id
        and (c.instructor_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator')
    )
  );

drop policy if exists "Course attendance deleted by administrators" on public.course_attendance;
create policy "Course attendance deleted by administrators"
  on public.course_attendance for delete to authenticated
  using ((select public.current_app_role()) = 'Administrator');

drop policy if exists "Certificates visible to submitter and clinic" on public.medical_certificates;
create policy "Certificates visible to submitter and clinic"
  on public.medical_certificates for select to authenticated
  using (
    submitted_by = (select auth.uid())
    or instructor_id = (select auth.uid())
    or (select public.current_app_role()) = 'Administrator'
    or (
      (select public.current_app_role()) = 'University Clinic'
      and submitted_by = instructor_id
    )
    or (
      (select public.current_app_role()) = 'Dean / Program Chair'
      and submitted_by <> instructor_id
    )
  );

drop policy if exists "Certificates visible to linked student" on public.medical_certificates;
create policy "Certificates visible to linked student"
  on public.medical_certificates for select to authenticated
  using (
    exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = medical_certificates.student_id
    )
  );

drop policy if exists "Instructors submit certificates for their classes" on public.medical_certificates;
create policy "Instructors submit certificates for their classes"
  on public.medical_certificates for insert to authenticated
  with check (
    instructor_id = (select auth.uid())
    and (select public.current_app_role()) = 'Instructor'
    and exists (
      select 1
      from public.course_attendance ca
      join public.courses c on c.id = ca.course_id
      where ca.id = medical_certificates.course_attendance_id
        and ca.student_id = medical_certificates.student_id
        and c.id = medical_certificates.course_id
        and c.instructor_id = (select auth.uid())
    )
  );

drop policy if exists "Students submit their own absence certificates" on public.medical_certificates;
create policy "Students submit their own absence certificates"
  on public.medical_certificates for insert to authenticated
  with check (
    submitted_by = (select auth.uid())
    and instructor_id is not null
    and status = 'Pending Dean Review'
    and char_length(btrim(clinic_name)) between 1 and 120
    and clinic_query = ''
    and validated_by is null
    and storage_path like (select auth.uid())::text || '/student-appeals/%'
    and exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = medical_certificates.student_id
    )
    and attendance_record_id is null
    and course_attendance_id is not null
    and exists (
      select 1 from public.course_attendance ca
      join public.courses c on c.id = ca.course_id
      where ca.id = medical_certificates.course_attendance_id
        and ca.student_id = medical_certificates.student_id
        and ca.course_id = medical_certificates.course_id
        and ca.status in ('Absent', 'Late')
        and c.instructor_id = medical_certificates.instructor_id
    )
  );

drop policy if exists "Certificates reviewed by submitter or clinic" on public.medical_certificates;
create policy "Certificates reviewed by submitter or clinic"
  on public.medical_certificates for update to authenticated
  using (
    (select public.current_app_role()) = 'Administrator'
    or (
      (select public.current_app_role()) = 'University Clinic'
      and submitted_by = instructor_id
    )
    or (
      instructor_id = (select auth.uid())
      and submitted_by = (select auth.uid())
    )
  )
  with check (
    (select public.current_app_role()) = 'Administrator'
    or (
      (select public.current_app_role()) = 'University Clinic'
      and submitted_by = instructor_id
    )
    or (
      instructor_id = (select auth.uid())
      and submitted_by = (select auth.uid())
    )
  );

drop policy if exists "Dean acknowledges student certificate appeals" on public.medical_certificates;
create policy "Dean acknowledges student certificate appeals"
  on public.medical_certificates for update to authenticated
  using (
    (select public.current_app_role()) = 'Dean / Program Chair'
    and submitted_by <> instructor_id
    and status = 'Pending Dean Review'
  )
  with check (
    (select public.current_app_role()) = 'Dean / Program Chair'
    and submitted_by <> instructor_id
    and status = 'Pending Instructor Acknowledgment'
    and dean_acknowledged_by = (select auth.uid())
    and dean_acknowledged_at is not null
  );

drop policy if exists "Assigned instructor acknowledges student certificate appeals" on public.medical_certificates;
create policy "Assigned instructor acknowledges student certificate appeals"
  on public.medical_certificates for update to authenticated
  using (
    (select public.current_app_role()) = 'Instructor'
    and instructor_id = (select auth.uid())
    and submitted_by <> instructor_id
    and status = 'Pending Instructor Acknowledgment'
  )
  with check (
    (select public.current_app_role()) = 'Instructor'
    and instructor_id = (select auth.uid())
    and submitted_by <> instructor_id
    and status = 'Excused'
    and instructor_acknowledged_by = (select auth.uid())
    and instructor_acknowledged_at is not null
  );

drop policy if exists "Parents acknowledge linked student attendance" on public.parent_acknowledgements;
create policy "Parents acknowledge linked student attendance"
  on public.parent_acknowledgements for insert to authenticated
  with check (
    parent_user_id = (select auth.uid())
    and exists (
      select 1 from public.parent_students ps
      where ps.parent_user_id = (select auth.uid())
        and ps.student_id = parent_acknowledgements.student_id
    )
    and (
      (attendance_record_id is not null and exists (
        select 1 from public.attendance_records ar
        where ar.id = parent_acknowledgements.attendance_record_id
          and ar.student_id = parent_acknowledgements.student_id
          and ar.status in ('Absent', 'Late')
      ))
      or (course_attendance_id is not null and exists (
        select 1 from public.course_attendance ca
        where ca.id = parent_acknowledgements.course_attendance_id
          and ca.student_id = parent_acknowledgements.student_id
          and ca.status in ('Absent', 'Late')
      ))
    )
  );

drop policy if exists "Acknowledgements visible to parent and school staff" on public.parent_acknowledgements;
create policy "Acknowledgements visible to parent and school staff"
  on public.parent_acknowledgements for select to authenticated
  using (
    parent_user_id = (select auth.uid())
    or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair', 'University Clinic')
    or exists (
      select 1
      from public.course_enrollments ce
      join public.courses c on c.id = ce.course_id
      where ce.student_id = parent_acknowledgements.student_id
        and c.instructor_id = (select auth.uid())
    )
  );

drop policy if exists "Students acknowledge their own attendance alerts" on public.student_alert_acknowledgements;
create policy "Students acknowledge their own attendance alerts"
  on public.student_alert_acknowledgements for insert to authenticated
  with check (
    exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = student_alert_acknowledgements.student_id
    )
    and (
      (attendance_record_id is not null and exists (
        select 1 from public.attendance_records ar
        where ar.id = student_alert_acknowledgements.attendance_record_id
          and ar.student_id = student_alert_acknowledgements.student_id
          and ar.status in ('Absent', 'Late')
      ))
      or (course_attendance_id is not null and exists (
        select 1 from public.course_attendance ca
        where ca.id = student_alert_acknowledgements.course_attendance_id
          and ca.student_id = student_alert_acknowledgements.student_id
          and ca.status in ('Absent', 'Late')
      ))
    )
  );

drop policy if exists "Student alert acknowledgements visible to owner and staff" on public.student_alert_acknowledgements;
create policy "Student alert acknowledgements visible to owner and staff"
  on public.student_alert_acknowledgements for select to authenticated
  using (
    exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = student_alert_acknowledgements.student_id
    )
    or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair', 'Instructor', 'University Clinic')
  );

drop policy if exists "Clinic requests visible to student and clinic staff" on public.clinic_requests;
create policy "Clinic requests visible to student and clinic staff"
  on public.clinic_requests for select to authenticated
  using (
    (select public.current_app_role()) in ('Administrator', 'University Clinic')
    or exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = clinic_requests.student_id
    )
  );

drop policy if exists "Students create their own clinic requests" on public.clinic_requests;
create policy "Students create their own clinic requests"
  on public.clinic_requests for insert to authenticated
  with check (
    status = 'New'
    and response = ''
    and exists (
      select 1 from public.profiles p
      join public.students s on s.student_number = p.id_number
      where p.id = (select auth.uid())
        and p.role = 'Student'
        and s.id = clinic_requests.student_id
    )
  );

drop policy if exists "Clinic staff respond to clinic requests" on public.clinic_requests;
create policy "Clinic staff respond to clinic requests"
  on public.clinic_requests for update to authenticated
  using ((select public.current_app_role()) in ('Administrator', 'University Clinic'))
  with check ((select public.current_app_role()) in ('Administrator', 'University Clinic'));

drop policy if exists "Clinic deliverables visible to clinic and linked student" on public.clinic_deliverables;
create policy "Clinic deliverables visible to clinic and linked student"
  on public.clinic_deliverables for select to authenticated
  using (
    (select public.current_app_role()) in ('Administrator', 'University Clinic')
    or student_id = (select public.current_student_id())
  );

drop policy if exists "Instructors manage their interventions" on public.interventions;
create policy "Instructors manage their interventions"
  on public.interventions for all to authenticated
  using (
    instructor_id = (select auth.uid())
    or (select public.current_app_role()) in ('Administrator', 'Dean / Program Chair')
  )
  with check (
    instructor_id = (select auth.uid())
    and exists (
      select 1
      from public.course_attendance ca
      join public.courses c on c.id = ca.course_id
      where ca.id = interventions.course_attendance_id
        and c.instructor_id = (select auth.uid())
    )
  );

drop policy if exists "Preferences visible to owner and admins" on public.user_preferences;
create policy "Preferences visible to owner and admins"
  on public.user_preferences for select to authenticated
  using (user_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator');

drop policy if exists "Preferences managed by owner and admins" on public.user_preferences;
create policy "Preferences managed by owner and admins"
  on public.user_preferences for all to authenticated
  using (user_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator')
  with check (user_id = (select auth.uid()) or (select public.current_app_role()) = 'Administrator');

drop policy if exists "Dean attendance acknowledgements visible to school staff" on public.dean_attendance_acknowledgements;
create policy "Dean attendance acknowledgements visible to school staff"
  on public.dean_attendance_acknowledgements for select to authenticated
  using ((select public.current_app_role()) in ('Dean / Program Chair', 'Administrator'));

drop policy if exists "Deans acknowledge recorded absence alerts" on public.dean_attendance_acknowledgements;
create policy "Deans acknowledge recorded absence alerts"
  on public.dean_attendance_acknowledgements for insert to authenticated
  with check (
    (select public.current_app_role()) = 'Dean / Program Chair'
    and dean_user_id = (select auth.uid())
    and exists (
      select 1
      from public.dean_attendance_alerts a
      where a.course_attendance_id = dean_attendance_acknowledgements.course_attendance_id
        and a.absence_streak = dean_attendance_acknowledgements.absence_streak
    )
  );

drop policy if exists "Notifications visible to recipient" on public.notifications;
create policy "Notifications visible to recipient"
  on public.notifications for select to authenticated
  using (recipient_user_id = (select auth.uid()));

drop policy if exists "Recipients update their notification read state" on public.notifications;
create policy "Recipients update their notification read state"
  on public.notifications for update to authenticated
  using (recipient_user_id = (select auth.uid()))
  with check (recipient_user_id = (select auth.uid()));

grant usage on schema public to authenticated;
grant select on public.profiles to anon;
grant select on public.profiles, public.students, public.parent_students, public.attendance_records, public.user_preferences to authenticated;
grant select on public.clinic_requests, public.student_alert_acknowledgements to authenticated;
grant select on public.clinic_deliverables to authenticated;
grant select, insert on public.dean_attendance_acknowledgements to authenticated;
grant select on public.notifications, public.dean_attendance_alerts to authenticated;
revoke insert, update, delete on public.notifications from authenticated;
grant update (read_at) on public.notifications to authenticated;
grant select, insert, update, delete on public.courses, public.course_enrollments, public.course_attendance to authenticated;
grant select, insert, update on public.medical_certificates, public.parent_acknowledgements, public.interventions to authenticated;
grant insert on public.clinic_requests, public.student_alert_acknowledgements to authenticated;
revoke update on public.clinic_requests from authenticated;
grant update (status, response, updated_at) on public.clinic_requests to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant update (username, id_number) on public.profiles to authenticated;
grant update (role, status) on public.profiles to authenticated;
grant insert, update, delete on public.students, public.parent_students, public.attendance_records, public.user_preferences to authenticated;
grant execute on function public.current_app_role() to authenticated;
revoke all on function public.deliver_clinic_certificate(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.deliver_clinic_certificate(uuid, text, text, text) to authenticated;
revoke all on function public.current_student_id() from public, anon;
revoke all on function public.is_current_student_enrolled(uuid) from public, anon;
grant execute on function public.current_student_id() to authenticated;
grant execute on function public.is_current_student_enrolled(uuid) to authenticated;

insert into storage.buckets (id, name, public)
values ('medical-certificates', 'medical-certificates', false)
on conflict (id) do nothing;

drop policy if exists "Certificate upload by assigned instructors" on storage.objects;
create policy "Certificate upload by assigned instructors"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'medical-certificates'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.current_app_role()) = 'Instructor'
  );

drop policy if exists "Certificate upload by linked students" on storage.objects;
create policy "Certificate upload by linked students"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'medical-certificates'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (storage.foldername(name))[2] = 'student-appeals'
    and (select public.current_app_role()) = 'Student'
  );

drop policy if exists "Certificate upload by clinic staff" on storage.objects;
create policy "Certificate upload by clinic staff"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'medical-certificates'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (storage.foldername(name))[2] = 'clinic-deliveries'
    and (select public.current_app_role()) in ('Administrator', 'University Clinic')
    and exists (
      select 1
      from public.clinic_requests cr
      where cr.id::text = (storage.foldername(name))[3]
        and cr.status <> 'Resolved'
        and not exists (
          select 1 from public.clinic_deliverables cd
          where cd.clinic_request_id = cr.id
        )
    )
  );

drop policy if exists "Certificate files visible to uploader and clinic" on storage.objects;
create policy "Certificate files visible to uploader and clinic"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'medical-certificates'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.current_app_role()) in ('Administrator', 'University Clinic')
    )
  );

drop policy if exists "Delivered certificates visible to linked students" on storage.objects;
create policy "Delivered certificates visible to linked students"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'medical-certificates'
    and exists (
      select 1
      from public.clinic_deliverables cd
      where cd.storage_path = name
        and cd.student_id = (select public.current_student_id())
    )
  );

drop policy if exists "Certificate files visible to Dean and assigned instructor" on storage.objects;
create policy "Certificate files visible to Dean and assigned instructor"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'medical-certificates'
    and exists (
      select 1
      from public.medical_certificates mc
      where mc.storage_path = name
        and (
          (
            (select public.current_app_role()) = 'Dean / Program Chair'
            and mc.submitted_by <> mc.instructor_id
          )
          or (
            (select public.current_app_role()) = 'Instructor'
            and mc.instructor_id = (select auth.uid())
            and mc.submitted_by <> mc.instructor_id
          )
        )
    )
  );

drop policy if exists "Certificate files removed by uploader or administrator" on storage.objects;
create policy "Certificate files removed by uploader or administrator"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'medical-certificates'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.current_app_role()) = 'Administrator'
    )
  );

-- Create the matching accounts under Authentication > Users first. These
-- statements assign the app's six role aliases when this script is applied.
update public.profiles set role = 'Administrator' where lower(email) = 'admin@chmsu.edu';
update public.profiles set role = 'Dean / Program Chair' where lower(email) = 'dean@chmsu.edu';
update public.profiles set role = 'Instructor' where lower(email) = 'teacher@chmsu.edu';
update public.profiles set role = 'Student' where lower(email) = 'student@chmsu.edu';
update public.profiles set role = 'University Clinic' where lower(email) = 'clinic@chmsu.edu';
update public.profiles set role = 'Parent / Guardian' where lower(email) = 'parent@chmsu.edu';

-- Remove records from the previous labeled roster before creating its renamed
-- replacement. Foreign keys cascade associated attendance and links.
delete from public.courses
where (course_code = 'DEMO 101' and title = 'Demo Attendance Class')
   or (course_code like 'TEST-Y%' and title like '%Attendance Test');

delete from public.students
where student_number like 'TEST-2026-%';

insert into public.students (name, student_number, grade, section)
values
  ('Emma Morgan', '2025-0814', 'Grade 8', 'Mahogany'),
  ('Noah Morgan', '2025-0527', 'Grade 5', 'Narra')
on conflict (student_number) do update
set name = excluded.name, grade = excluded.grade, section = excluded.section;

insert into public.attendance_records (student_id, attendance_date, status, check_in)
select
  s.id,
  (timezone('Asia/Manila', now())::date - day_offset)::date,
  case
    when day_offset = 0 and s.student_number = '2025-0527' then 'Late'
    when day_offset = 0 then 'Present'
    when day_offset = 4 and s.student_number = '2025-0814' then 'Late'
    when day_offset = 6 and s.student_number = '2025-0814' then 'Absent'
    when day_offset = 10 and s.student_number = '2025-0527' then 'Absent'
    else 'Present'
  end,
  case
    when (day_offset = 6 and s.student_number = '2025-0814')
      or (day_offset = 10 and s.student_number = '2025-0527') then null
    when day_offset = 0 and s.student_number = '2025-0527' then time '08:09'
    when day_offset = 4 and s.student_number = '2025-0814' then time '08:16'
    when s.student_number = '2025-0814' then time '07:42'
    else time '07:51'
  end
from public.students s
cross join generate_series(0, 29) as day_offset
where s.student_number in ('2025-0814', '2025-0527')
  and extract(isodow from (timezone('Asia/Manila', now())::date - day_offset)) between 1 and 5
on conflict do nothing;

update public.profiles
set id_number = '2025-0814'
where lower(email) = 'student@chmsu.edu'
  and (id_number is null or btrim(id_number) = '');

insert into public.parent_students (parent_user_id, student_id)
select p.id, s.id
from public.profiles p
cross join public.students s
where lower(p.email) = 'parent@chmsu.edu'
  and s.student_number in ('2025-0814', '2025-0527')
on conflict do nothing;

insert into public.courses (instructor_id, course_code, title, schedule, room, section)
select p.id, 'IS 301', 'Human Computer Interaction', 'MW 10:00-11:30 AM', 'Room 204', 'Section A'
from public.profiles p
where lower(p.email) = 'teacher@chmsu.edu'
  and not exists (
    select 1 from public.courses c
    where c.instructor_id = p.id and c.course_code = 'IS 301' and c.section = 'Section A'
  );

insert into public.course_enrollments (course_id, student_id)
select c.id, s.id
from public.courses c
join public.profiles p on p.id = c.instructor_id
cross join public.students s
where lower(p.email) = 'teacher@chmsu.edu'
  and c.course_code = 'IS 301'
  and c.title = 'Human Computer Interaction'
  and c.section = 'Section A'
  and s.student_number in ('2025-0814', '2025-0527')
on conflict do nothing;

insert into public.course_attendance (course_id, student_id, attendance_date, status, check_in)
select
  c.id,
  s.id,
  timezone('Asia/Manila', now())::date,
  case when s.student_number = '2025-0527' then 'Late' else 'Present' end,
  case when s.student_number = '2025-0527' then time '08:09' else time '07:42' end
from public.courses c
join public.profiles p on p.id = c.instructor_id
cross join public.students s
where lower(p.email) = 'teacher@chmsu.edu'
  and c.course_code = 'IS 301'
  and c.title = 'Human Computer Interaction'
  and c.section = 'Section A'
  and s.student_number in ('2025-0814', '2025-0527')
on conflict (course_id, student_id, attendance_date) do nothing;

insert into public.students (name, student_number, grade, section)
select
  format('Student %s-%s-%s', years.year_code, sections.section, lpad(numbers.student_number::text, 2, '0')),
  format('2026-%s-%s-%s', years.year_code, sections.section, lpad(numbers.student_number::text, 2, '0')),
  years.year_label,
  sections.section
from (values
  ('1st Year', 'Y1'),
  ('2nd Year', 'Y2'),
  ('3rd Year', 'Y3'),
  ('4th Year', 'Y4')
) as years(year_label, year_code)
cross join (values ('A'), ('B')) as sections(section)
cross join generate_series(1, 30) as numbers(student_number)
on conflict (student_number) do nothing;

with scheduled_sections(year_label, year_code, section, course_code, title, schedule, room) as (
  values
    ('1st Year', 'Y1', 'A', 'IS-101-A', 'Information Systems Fundamentals', 'M 8:00-9:00 AM', 'Room 101'),
    ('1st Year', 'Y1', 'B', 'IS-101-B', 'Information Systems Fundamentals', 'M 9:00-10:00 AM', 'Room 101'),
    ('2nd Year', 'Y2', 'A', 'IS-201-A', 'Data Management', 'T 8:00-9:00 AM', 'Room 201'),
    ('2nd Year', 'Y2', 'B', 'IS-201-B', 'Data Management', 'T 9:00-10:00 AM', 'Room 201'),
    ('3rd Year', 'Y3', 'A', 'IS-301-A', 'Systems Analysis', 'W 8:00-9:00 AM', 'Room 301'),
    ('3rd Year', 'Y3', 'B', 'IS-301-B', 'Systems Analysis', 'W 9:00-10:00 AM', 'Room 301'),
    ('4th Year', 'Y4', 'A', 'IS-401-A', 'Software Engineering', 'TH 8:00-9:00 AM', 'Room 401'),
    ('4th Year', 'Y4', 'B', 'IS-401-B', 'Software Engineering', 'TH 9:00-10:00 AM', 'Room 401')
)
insert into public.courses (instructor_id, course_code, title, schedule, room, section)
select
  p.id,
  scheduled_sections.course_code,
  scheduled_sections.title,
  scheduled_sections.schedule,
  scheduled_sections.room,
  format('%s - Section %s', scheduled_sections.year_label, scheduled_sections.section)
from public.profiles p
cross join scheduled_sections
where lower(p.email) = 'teacher@chmsu.edu'
  and p.role = 'Instructor'
  and p.status = 'Active'
  and not exists (
    select 1
    from public.courses c
    where c.instructor_id = p.id
      and c.course_code = scheduled_sections.course_code
      and c.section = format('%s - Section %s', scheduled_sections.year_label, scheduled_sections.section)
  );

with scheduled_sections(year_label, year_code, section, course_code, title) as (
  values
    ('1st Year', 'Y1', 'A', 'IS-101-A', 'Information Systems Fundamentals'),
    ('1st Year', 'Y1', 'B', 'IS-101-B', 'Information Systems Fundamentals'),
    ('2nd Year', 'Y2', 'A', 'IS-201-A', 'Data Management'),
    ('2nd Year', 'Y2', 'B', 'IS-201-B', 'Data Management'),
    ('3rd Year', 'Y3', 'A', 'IS-301-A', 'Systems Analysis'),
    ('3rd Year', 'Y3', 'B', 'IS-301-B', 'Systems Analysis'),
    ('4th Year', 'Y4', 'A', 'IS-401-A', 'Software Engineering'),
    ('4th Year', 'Y4', 'B', 'IS-401-B', 'Software Engineering')
)
insert into public.course_enrollments (course_id, student_id)
select c.id, s.id
from public.profiles p
join public.courses c on c.instructor_id = p.id
join scheduled_sections
  on c.course_code = scheduled_sections.course_code
  and c.title = scheduled_sections.title
  and c.section = format('%s - Section %s', scheduled_sections.year_label, scheduled_sections.section)
join public.students s
  on s.grade = scheduled_sections.year_label
  and s.section = scheduled_sections.section
  and s.student_number like format('2026-%s-%s-%%', scheduled_sections.year_code, scheduled_sections.section)
where lower(p.email) = 'teacher@chmsu.edu'
on conflict do nothing;

with sample_absences(student_number, course_code, attendance_date) as (
  values
    ('2026-Y1-A-01', 'IS-101-A', date '2026-11-16'),
    ('2026-Y1-A-01', 'IS-101-A', date '2026-11-23'),
    ('2026-Y1-A-01', 'IS-101-A', date '2026-11-30'),
    ('2026-Y2-A-01', 'IS-201-A', date '2026-11-17'),
    ('2026-Y2-A-01', 'IS-201-A', date '2026-11-24'),
    ('2026-Y1-B-01', 'IS-101-B', date '2026-11-30')
)
insert into public.course_attendance (course_id, student_id, attendance_date, status, check_in)
select c.id, s.id, sample_absences.attendance_date, 'Absent', null
from sample_absences
join public.students s on s.student_number = sample_absences.student_number
join public.courses c on c.course_code = sample_absences.course_code
join public.profiles p on p.id = c.instructor_id
where lower(p.email) = 'teacher@chmsu.edu'
on conflict (course_id, student_id, attendance_date) do nothing;

insert into public.students (name, student_number, grade, section, program)
values
  ('Andrea Molina', '2024-0142', '3rd Year', 'A', 'BS Information Systems'),
  ('Marco Villanueva', '2024-0186', '2nd Year', 'B', 'BS Information Systems'),
  ('Kyla Santos', '2024-0221', '1st Year', 'A', 'BS Information Systems')
on conflict (student_number) do update
set name = excluded.name,
    grade = excluded.grade,
    section = excluded.section,
    program = excluded.program;

delete from public.clinic_requests cr
using public.students s
where cr.student_id = s.id
  and s.student_number in ('2026-Y3-A-01', '2026-Y3-A-02', '2026-Y3-B-01', '2026-Y3-B-02')
  and cr.subject in (
    'Routine checkup request',
    'Clinic checkup follow-up',
    'Certificate request',
    'Wellness consultation'
  );

with clinic_request_samples(request_code, student_number, subject, message, status, response, created_at, updated_at) as (
  values
    ('MR-2026-094', '2024-0142', 'Medical checkup for fever-related absence', 'Medical checkup for fever-related absence', 'Resolved', 'clinic-certificate-andrea-molina-oct15.pdf', timestamptz '2026-10-15 09:40:00+08', timestamptz '2026-10-15 11:30:00+08'),
    ('MR-2026-104', '2024-0142', 'Fever and respiratory symptoms', 'Fever and respiratory symptoms', 'New', '', timestamptz '2026-10-16 09:42:00+08', timestamptz '2026-10-16 09:42:00+08'),
    ('MR-2026-103', '2024-0186', 'Physical checkup after class absence', 'Physical checkup after class absence', 'In review', 'Checkup scheduled for Oct 21, 2026.', timestamptz '2026-10-20 14:15:00+08', timestamptz '2026-10-20 14:15:00+08'),
    ('MR-2026-099', '2024-0221', 'Migraine and dizziness', 'Migraine and dizziness', 'Resolved', 'medical-certificate-kyla-santos-oct18.pdf', timestamptz '2026-10-18 09:00:00+08', timestamptz '2026-10-18 15:40:00+08')
)
insert into public.clinic_requests (request_code, student_id, subject, message, status, response, created_at, updated_at)
select clinic_request_samples.request_code, s.id, clinic_request_samples.subject, clinic_request_samples.message,
  clinic_request_samples.status, clinic_request_samples.response, clinic_request_samples.created_at, clinic_request_samples.updated_at
from clinic_request_samples
join public.students s on s.student_number = clinic_request_samples.student_number
where not exists (
  select 1
  from public.clinic_requests existing
  where existing.request_code = clinic_request_samples.request_code
     or (existing.student_id = s.id and existing.subject = clinic_request_samples.subject)
);

notify pgrst, 'reload schema';

