create table if not exists public.reviews (
    id uuid primary key default gen_random_uuid(),
    reviewer_name text,
    rating smallint not null,
    comment text,
    created_at timestamptz not null default now(),
    constraint reviews_rating_range check (rating between 1 and 5),
    constraint reviews_name_length check (
        reviewer_name is null or char_length(reviewer_name) <= 60
    ),
    constraint reviews_comment_length check (
        comment is null or char_length(comment) <= 1200
    ),
    constraint reviews_comment_not_blank check (
        comment is null or char_length(btrim(comment)) > 0
    )
);

alter table public.reviews enable row level security;
revoke all on table public.reviews from PUBLIC, anon, authenticated;
grant usage on schema public to anon;
grant select, insert on table public.reviews to anon;
create index if not exists reviews_created_at_idx
    on public.reviews (created_at desc, id desc);

drop policy if exists "Anyone can read reviews" on public.reviews;
create policy "Anyone can read reviews"
on public.reviews
for select
to anon
using (true);

drop policy if exists "Anyone can submit a review" on public.reviews;
create policy "Anyone can submit a review"
on public.reviews
for insert
to anon
with check (
    rating between 1 and 5
    and (reviewer_name is null or char_length(reviewer_name) <= 60)
    and (
        comment is null
        or (
            char_length(comment) <= 1200
            and char_length(btrim(comment)) > 0
        )
    )
);

do $$
begin
    if exists (
        select 1
        from pg_publication
        where pubname = 'supabase_realtime'
    ) and not exists (
        select 1
        from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'reviews'
    ) then
        alter publication supabase_realtime add table public.reviews;
    end if;
end
$$;
