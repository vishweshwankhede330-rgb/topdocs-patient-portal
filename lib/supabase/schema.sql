create table if not exists patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile_number text not null,
  age integer,
  gender text,
  symptoms text not null,
  portal_token_hash text,
  portal_token_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists consultations (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references patients(id) on delete cascade,
  status text not null default 'request_received',
  current_step text not null default 'request_received',
  consultation_fee numeric,
  scheduled_at timestamptz,
  zoom_join_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists patient_reports (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references patients(id) on delete cascade,
  consultation_id uuid not null references consultations(id) on delete cascade,
  file_name text not null,
  file_type text not null,
  file_size bigint not null,
  storage_bucket text not null default 'patient-reports',
  storage_path text not null,
  upload_status text not null default 'uploaded',
  uploaded_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index if not exists patient_reports_patient_id_idx on patient_reports(patient_id);
create index if not exists patient_reports_consultation_id_idx on patient_reports(consultation_id);

create table if not exists zoom_meetings (
  id uuid primary key default gen_random_uuid(),
  consultation_id uuid references consultations(id) on delete cascade,
  patient_id uuid references patients(id) on delete cascade,
  doctor_id text not null,
  meeting_id text not null,
  join_url text not null,
  start_url text not null,
  password text,
  scheduled_time timestamptz not null,
  selected_date_label text,
  selected_time_label text,
  status text not null default 'scheduled',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists zoom_meetings_consultation_id_idx on zoom_meetings(consultation_id);
create index if not exists zoom_meetings_patient_id_idx on zoom_meetings(patient_id);
create index if not exists zoom_meetings_meeting_id_idx on zoom_meetings(meeting_id);

insert into storage.buckets (id, name, public)
values ('patient-reports', 'patient-reports', false)
on conflict (id) do nothing;
