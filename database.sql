-- Demo tables for the extended Task Manager
create table if not exists categories (
  id bigint generated always as identity primary key,
  name text not null
);

create table if not exists tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  completed boolean not null default false,
  category_id bigint references categories(id) on delete set null
);

-- Sample data
insert into categories (name) values ('University'), ('Work'), ('Personal');

insert into tasks (title, description, completed, category_id) values
  ('Prepare SQL presentation', 'Team Project IT', false, 1),
  ('Finish report', null, true, 2),
  ('Buy groceries', 'Milk, bread', false, 3);

-- Row Level Security (demo: public anon access)
alter table categories enable row level security;
alter table tasks enable row level security;

create policy "anon select categories" on categories for select to anon using (true);
create policy "anon insert categories" on categories for insert to anon with check (true);

create policy "anon select tasks" on tasks for select to anon using (true);
create policy "anon insert tasks" on tasks for insert to anon with check (true);
create policy "anon update tasks" on tasks for update to anon using (true) with check (true);
create policy "anon delete tasks" on tasks for delete to anon using (true);
