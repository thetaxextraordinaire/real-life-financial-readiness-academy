-- Phase 1 light accounts. Parents sign in. Learners are profiles in the household,
-- not separate logins. Learner rows store a first name and an age range only.
-- They are never sent to GoHighLevel.

create table if not exists public.learner_profiles (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households (id) on delete cascade,
  first_name text not null check (char_length(btrim(first_name)) between 1 and 40),
  age_band integer not null check (age_band in (13, 18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68, 73, 78, 83, 88)),
  consent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.learner_progress (
  learner_id uuid primary key references public.learner_profiles (id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.learner_profiles enable row level security;
alter table public.learner_progress enable row level security;

grant select, insert, update, delete on public.learner_profiles to authenticated;
grant select, insert, update, delete on public.learner_progress to authenticated;
grant select, insert on public.households to authenticated;
grant select, insert on public.household_members to authenticated;
grant insert on public.consents to authenticated;

-- A signed-in adult can open their own household.
drop policy if exists households_purchaser_insert on public.households;
create policy households_purchaser_insert on public.households
  for insert to authenticated
  with check (purchaser_user_id = (select auth.uid()));

drop policy if exists household_members_purchaser_insert on public.household_members;
create policy household_members_purchaser_insert on public.household_members
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and relationship = 'purchaser'
    and exists (
      select 1 from public.households h
      where h.id = household_id and h.purchaser_user_id = (select auth.uid())
    )
  );

drop policy if exists learner_profiles_household on public.learner_profiles;
create policy learner_profiles_household on public.learner_profiles
  for all to authenticated
  using (exists (
    select 1 from public.households h
    where h.id = household_id and h.purchaser_user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.households h
    where h.id = household_id and h.purchaser_user_id = (select auth.uid())
  ));

drop policy if exists learner_progress_household on public.learner_progress;
create policy learner_progress_household on public.learner_progress
  for all to authenticated
  using (exists (
    select 1 from public.learner_profiles lp
    join public.households h on h.id = lp.household_id
    where lp.id = learner_id and h.purchaser_user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.learner_profiles lp
    join public.households h on h.id = lp.household_id
    where lp.id = learner_id and h.purchaser_user_id = (select auth.uid())
  ));

-- Consent can point at a learner profile when the child has no login of their own.
alter table public.consents alter column student_user_id drop not null;
alter table public.consents add column if not exists learner_profile_id uuid references public.learner_profiles (id) on delete cascade;
alter table public.consents drop constraint if exists consents_subject_check;
alter table public.consents add constraint consents_subject_check
  check (student_user_id is not null or learner_profile_id is not null);

drop policy if exists consents_parent_insert on public.consents;
create policy consents_parent_insert on public.consents
  for insert to authenticated
  with check (parent_user_id = (select auth.uid()));
