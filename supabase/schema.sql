create extension if not exists "uuid-ossp";

create table users (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('admin', 'recruiter', 'hiring_manager', 'reviewer')),
  created_at timestamptz not null default now()
);

create table candidates (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  email text not null,
  location text,
  current_title text,
  stage text not null,
  fit_score numeric not null default 0 check (fit_score between 0 and 100),
  interview_score numeric not null default 0 check (interview_score between 0 and 100),
  hiring_score numeric not null default 0 check (hiring_score between 0 and 100),
  risk_score numeric not null default 0 check (risk_score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table jobs (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  department text not null,
  level text not null,
  location text not null,
  description text not null,
  required_skills text[] not null default '{}',
  nice_to_have_skills text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table resumes (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid not null references candidates(id) on delete cascade,
  file_name text not null,
  file_type text not null,
  storage_path text,
  parsed_json jsonb not null default '{}',
  confidence numeric not null default 0 check (confidence between 0 and 100),
  created_at timestamptz not null default now()
);

create table interviews (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid not null references candidates(id) on delete cascade,
  job_id uuid not null references jobs(id) on delete cascade,
  status text not null check (status in ('planned', 'active', 'completed', 'cancelled')),
  interview_plan jsonb not null default '{}',
  scheduled_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table transcripts (
  id uuid primary key default uuid_generate_v4(),
  interview_id uuid not null references interviews(id) on delete cascade,
  provider text not null default 'mock',
  conversation jsonb not null default '[]',
  speaking_pace numeric not null default 0 check (speaking_pace >= 0),
  confidence numeric not null default 0 check (confidence between 0 and 100),
  created_at timestamptz not null default now()
);

create table scores (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid not null references candidates(id) on delete cascade,
  interview_id uuid references interviews(id) on delete set null,
  score_type text not null,
  value numeric not null check (value between 0 and 100),
  evidence jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table reports (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid references candidates(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  report_type text not null,
  title text not null,
  content jsonb not null default '{}',
  storage_path text,
  created_at timestamptz not null default now()
);

create table agent_runs (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid references candidates(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  agent_name text not null,
  status text not null check (status in ('queued', 'running', 'succeeded', 'failed')),
  input jsonb not null default '{}',
  output jsonb not null default '{}',
  trace jsonb not null default '[]',
  error text,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table audit_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index idx_candidates_stage on candidates(stage);
create index idx_resumes_candidate_id on resumes(candidate_id);
create index idx_interviews_candidate_id on interviews(candidate_id);
create index idx_scores_candidate_id on scores(candidate_id);
create index idx_agent_runs_candidate_id on agent_runs(candidate_id);
create index idx_audit_logs_entity on audit_logs(entity_type, entity_id);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger candidates_set_updated_at
before update on candidates
for each row execute function set_updated_at();

create trigger jobs_set_updated_at
before update on jobs
for each row execute function set_updated_at();

alter table users enable row level security;
alter table candidates enable row level security;
alter table jobs enable row level security;
alter table resumes enable row level security;
alter table interviews enable row level security;
alter table transcripts enable row level security;
alter table scores enable row level security;
alter table reports enable row level security;
alter table agent_runs enable row level security;
alter table audit_logs enable row level security;

create policy "authenticated users can read users" on users for select to authenticated using (true);
create policy "authenticated users can read candidates" on candidates for select to authenticated using (true);
create policy "authenticated users can read jobs" on jobs for select to authenticated using (true);
create policy "authenticated users can read resumes" on resumes for select to authenticated using (true);
create policy "authenticated users can read interviews" on interviews for select to authenticated using (true);
create policy "authenticated users can read transcripts" on transcripts for select to authenticated using (true);
create policy "authenticated users can read scores" on scores for select to authenticated using (true);
create policy "authenticated users can read reports" on reports for select to authenticated using (true);
create policy "authenticated users can read agent runs" on agent_runs for select to authenticated using (true);
create policy "authenticated users can read audit logs" on audit_logs for select to authenticated using (true);

create policy "service role can manage candidates" on candidates for all to service_role using (true) with check (true);
create policy "service role can manage jobs" on jobs for all to service_role using (true) with check (true);
create policy "service role can manage resumes" on resumes for all to service_role using (true) with check (true);
create policy "service role can manage interviews" on interviews for all to service_role using (true) with check (true);
create policy "service role can manage transcripts" on transcripts for all to service_role using (true) with check (true);
create policy "service role can manage scores" on scores for all to service_role using (true) with check (true);
create policy "service role can manage reports" on reports for all to service_role using (true) with check (true);
create policy "service role can manage agent runs" on agent_runs for all to service_role using (true) with check (true);
create policy "service role can manage audit logs" on audit_logs for all to service_role using (true) with check (true);
