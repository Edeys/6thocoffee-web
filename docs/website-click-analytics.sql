create table if not exists public.website_analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (
    event_type in ('page_view', 'shopee_product_click', 'shopee_store_click', 'zalo_click')
  ),
  session_id uuid not null,
  product_slug text check (product_slug is null or product_slug ~ '^[a-z0-9-]{1,80}$'),
  product_name text check (product_name is null or char_length(product_name) between 1 and 120),
  click_source text check (click_source is null or click_source ~ '^[a-z0-9_-]{1,64}$'),
  page_path text not null check (page_path ~ '^/[A-Za-z0-9/._-]{0,199}$'),
  target_url text check (
    target_url is null or (char_length(target_url) <= 500 and target_url ~ '^https://')
  ),
  referrer_host text check (referrer_host is null or char_length(referrer_host) <= 120),
  referral_code text check (referral_code is null or referral_code ~ '^[A-Za-z0-9_-]{1,64}$'),
  utm_source text check (utm_source is null or char_length(utm_source) <= 120),
  utm_medium text check (utm_medium is null or char_length(utm_medium) <= 120),
  utm_campaign text check (utm_campaign is null or char_length(utm_campaign) <= 120),
  utm_content text check (utm_content is null or char_length(utm_content) <= 120),
  utm_term text check (utm_term is null or char_length(utm_term) <= 120),
  created_at timestamptz not null default now(),
  constraint shopee_product_click_requires_product check (
    event_type <> 'shopee_product_click'
    or (product_slug is not null and product_name is not null)
  )
);

create index if not exists idx_website_analytics_events_created_at
  on public.website_analytics_events (created_at desc);

create index if not exists idx_website_analytics_events_type_ref
  on public.website_analytics_events (event_type, referral_code, created_at desc);

create index if not exists idx_website_analytics_events_product
  on public.website_analytics_events (product_slug, created_at desc)
  where product_slug is not null;

alter table public.website_analytics_events enable row level security;

revoke all on table public.website_analytics_events from public, anon, authenticated;
grant usage on schema public to anon;
grant insert on table public.website_analytics_events to anon;

drop policy if exists "anonymous shopee click insert" on public.website_analytics_events;
drop policy if exists "anonymous analytics event insert" on public.website_analytics_events;
create policy "anonymous analytics event insert"
  on public.website_analytics_events
  for insert
  to anon
  with check (
    event_type in ('page_view', 'shopee_product_click', 'shopee_store_click', 'zalo_click')
  );

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace view private.shopee_clicks_by_product_and_referral
with (security_invoker = true)
as
select
  (created_at at time zone 'Asia/Ho_Chi_Minh')::date as click_day,
  product_slug,
  product_name,
  coalesce(click_source, '(unknown)') as click_source,
  coalesce(referral_code, '(direct)') as referral_code,
  coalesce(utm_source, '(none)') as utm_source,
  coalesce(utm_campaign, '(none)') as utm_campaign,
  count(*)::bigint as clicks,
  count(distinct session_id)::bigint as sessions
from public.website_analytics_events
where event_type = 'shopee_product_click'
group by 1, 2, 3, 4, 5, 6, 7;

create or replace view private.referral_funnel_daily
with (security_invoker = true)
as
select
  (created_at at time zone 'Asia/Ho_Chi_Minh')::date as event_day,
  coalesce(referral_code, '(direct)') as referral_code,
  coalesce(utm_source, '(none)') as utm_source,
  coalesce(utm_medium, '(none)') as utm_medium,
  coalesce(utm_campaign, '(none)') as utm_campaign,
  count(*) filter (where event_type = 'page_view')::bigint as page_views,
  count(distinct session_id)::bigint as unique_sessions,
  count(*) filter (where event_type = 'shopee_product_click')::bigint as shopee_product_clicks,
  count(*) filter (where event_type = 'shopee_store_click')::bigint as shopee_store_clicks,
  count(*) filter (where event_type = 'zalo_click')::bigint as zalo_clicks,
  round(
    100.0 * count(distinct session_id) filter (where event_type in ('shopee_product_click', 'shopee_store_click'))
    / nullif(count(distinct session_id), 0),
    2
  ) as shopee_session_ctr_pct
from public.website_analytics_events
group by 1, 2, 3, 4, 5;

create or replace view private.page_performance_daily
with (security_invoker = true)
as
select
  (created_at at time zone 'Asia/Ho_Chi_Minh')::date as event_day,
  page_path,
  count(*) filter (where event_type = 'page_view')::bigint as page_views,
  count(distinct session_id)::bigint as unique_sessions,
  count(*) filter (where event_type = 'shopee_product_click')::bigint as shopee_product_clicks,
  count(*) filter (where event_type = 'shopee_store_click')::bigint as shopee_store_clicks,
  count(*) filter (where event_type = 'zalo_click')::bigint as zalo_clicks
from public.website_analytics_events
group by 1, 2;

revoke all on private.shopee_clicks_by_product_and_referral from public, anon, authenticated;
revoke all on private.referral_funnel_daily from public, anon, authenticated;
revoke all on private.page_performance_daily from public, anon, authenticated;

comment on table public.website_analytics_events is
  'Anonymous page views and outbound Shopee/Zalo clicks from the 6 Tho Coffee website. No customer PII or Shopee order data is stored.';

notify pgrst, 'reload schema';
