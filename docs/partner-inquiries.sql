create table if not exists public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  topics text[] not null check (
    cardinality(topics) between 1 and 5
    and topics <@ array['cafe', 'microlot', 'blend', 'coldbrew', 'farmvisit']::text[]
  ),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 8 and 32),
  organization text check (organization is null or char_length(organization) <= 120),
  monthly_volume text check (monthly_volume is null or char_length(monthly_volume) <= 80),
  notes text check (notes is null or char_length(notes) <= 2000),
  lang text not null default 'vi' check (lang in ('vi', 'en')),
  page_path text not null default '/' check (page_path ~ '^/[A-Za-z0-9/._-]{0,199}$'),
  referral_code text check (referral_code is null or referral_code ~ '^[A-Za-z0-9_-]{1,64}$'),
  utm_source text check (utm_source is null or char_length(utm_source) <= 120),
  utm_medium text check (utm_medium is null or char_length(utm_medium) <= 120),
  utm_campaign text check (utm_campaign is null or char_length(utm_campaign) <= 120),
  ip_hash text check (ip_hash is null or ip_hash ~ '^[a-f0-9]{64}$'),
  email_status text not null default 'pending' check (
    email_status in ('pending', 'sent', 'failed', 'skipped')
  ),
  email_id text check (email_id is null or char_length(email_id) <= 120),
  email_error text check (email_error is null or char_length(email_error) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists idx_partner_inquiries_created_at
  on public.partner_inquiries (created_at desc);

create index if not exists idx_partner_inquiries_ip_rate_limit
  on public.partner_inquiries (ip_hash, created_at desc)
  where ip_hash is not null;

alter table public.partner_inquiries enable row level security;

revoke all on table public.partner_inquiries from public, anon, authenticated;
grant usage on schema public to service_role;
grant select, insert, update on table public.partner_inquiries to service_role;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace view private.recent_partner_inquiries
with (security_invoker = true)
as
select
  id,
  (created_at at time zone 'Asia/Ho_Chi_Minh') as submitted_at_vn,
  topics,
  full_name,
  phone,
  coalesce(organization, 'Cá nhân') as organization,
  coalesce(monthly_volume, 'Trao đổi thêm') as monthly_volume,
  notes,
  page_path,
  referral_code,
  utm_source,
  utm_campaign,
  email_status,
  email_id,
  email_error
from public.partner_inquiries
order by created_at desc;

revoke all on private.recent_partner_inquiries from public, anon, authenticated;

comment on table public.partner_inquiries is
  'Wholesale, sample roast, micro-lot, and farm visit inquiries submitted via 6thocoffee.com. Written exclusively by the send-partner-inquiry Edge Function using service_role.';

notify pgrst, 'reload schema';
