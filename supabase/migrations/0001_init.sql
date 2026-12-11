-- POSECLIP · initial schema
-- Rules enforced here come from docs/PRODUCT_RULES.md. The app repeats them in
-- src/lib/rules for instant feedback; the database is the authority.
-- Every table has row-level security on.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type account_role as enum ('Stylist', 'Creator', 'Designer', 'Brand', 'Manufacturer', 'Business');
create type age_band as enum ('under16', '16-17', '18+');
create type region as enum ('us', 'ca', 'uk', 'eu');
create type visibility as enum ('public', 'followers', 'private');
create type consent_state as enum ('n/a', 'pending', 'approved', 'blocked', 'appealed');
create type pro_status as enum ('none', 'in_review', 'approved', 'rejected');
create type order_status as enum ('placed', 'parent_approval', 'paid', 'shipped', 'delivered', 'return_requested', 'returned', 'cancelled', 'withdrawn');
create type payout_status as enum ('pending', 'held', 'released', 'paid');
create type message_privacy as enum ('everyone', 'following', 'nobody');
create type sound_source as enum ('library', 'own', 'other');

-- ---------------------------------------------------------------------------
-- Profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9._]{3,24}$'),
  display_name text not null default '',
  role account_role not null default 'Stylist',
  birthday date,
  age_band age_band not null default '18+',
  region region not null default 'us',
  consent consent_state not null default 'n/a',
  pro_status pro_status not null default 'none',
  message_privacy message_privacy not null default 'everyone',
  -- Fit data is self-reported only: height, size worn and fit tags. Never derived from photos.
  height_cm int check (height_cm between 120 and 230),
  size_worn text,
  fit_tags text[] not null default '{}',
  share_fit_with_brands boolean not null default false,
  waitlisted boolean not null default true,
  created_at timestamptz not null default now()
);

-- Reserved usernames: the brand, sister apps that must never mix, staff words, and
-- celebrity/artist names held for that person (claimed through verification).
create table reserved_usernames (
  username text primary key,
  reason text not null,
  claimable_by_verification boolean not null default false
);
insert into reserved_usernames values
  ('poseclip', 'brand', false), ('stiqhy', 'sister app', false), ('pliqture', 'sister app', false), ('popglyph', 'sister app', false),
  ('admin', 'staff', false), ('support', 'staff', false), ('help', 'staff', false), ('official', 'staff', false), ('staff', 'staff', false),
  ('security', 'staff', false), ('legal', 'staff', false),
  ('avamonroe', 'public figure', true), ('lumenquartet', 'artist', true), ('thecrownband', 'artist', true), ('djsolaris', 'artist', true);

create or replace function profiles_guard() returns trigger language plpgsql as $$
begin
  -- Users must be 16 or older. Under-16 sign-ups are refused and nothing is kept.
  if new.birthday is not null then
    new.age_band := case
      when new.birthday > (current_date - interval '16 years') then 'under16'
      when new.birthday > (current_date - interval '18 years') then '16-17'
      else '18+' end;
    if new.age_band = 'under16' then
      raise exception 'POSECLIP is for people 16 and older' using errcode = 'check_violation';
    end if;
  end if;
  -- 16–17s need verified parent or guardian consent and can only be Stylists.
  if new.age_band = '16-17' then
    new.role := 'Stylist';
    if new.consent = 'n/a' then new.consent := 'pending'; end if;
  end if;
  -- Reserved handles stay reserved unless verification approved the claim.
  if exists (select 1 from reserved_usernames r where r.username = new.username
             and not (r.claimable_by_verification and new.pro_status = 'approved')) then
    raise exception 'That username is reserved' using errcode = 'unique_violation';
  end if;
  return new;
end $$;
create trigger profiles_guard before insert or update on profiles for each row execute function profiles_guard();

-- ---------------------------------------------------------------------------
-- Waitlist, access codes and invites
-- ---------------------------------------------------------------------------
create table access_codes (
  code text primary key,
  owner_id uuid references profiles (id) on delete cascade,  -- null for codes POSECLIP emails
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',  -- codes expire after 14 days
  seats int not null default 5 check (seats = 5),                       -- each code covers 5 people
  used int not null default 0 check (used >= 0 and used <= seats)
);

create or replace function invites_cap() returns trigger language plpgsql as $$
begin
  -- Each member can refer 4 people, each with their own code.
  if new.owner_id is not null and (select count(*) from access_codes where owner_id = new.owner_id) >= 4 then
    raise exception 'You have used all 4 invites';
  end if;
  return new;
end $$;
create trigger invites_cap before insert on access_codes for each row execute function invites_cap();

create or replace function redeem_access_code(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare c access_codes;
begin
  -- Only a signed-in member who is still on the waitlist can take a seat, so a
  -- code can't be burned by anonymous or repeated calls.
  if auth.uid() is null then return false; end if;
  if not exists (select 1 from profiles p where p.id = auth.uid() and p.waitlisted) then return false; end if;
  select * into c from access_codes where code = upper(p_code) for update;
  if not found or c.expires_at <= now() or c.used >= c.seats then return false; end if;
  update access_codes set used = used + 1 where code = c.code;
  update profiles set waitlisted = false where id = auth.uid();
  return true;
end $$;

-- ---------------------------------------------------------------------------
-- Parent consent (16–17) and appeals
-- ---------------------------------------------------------------------------
create table parent_consents (
  id uuid primary key default gen_random_uuid(),
  teen_id uuid not null references profiles (id) on delete cascade,
  parent_email text not null,
  state consent_state not null default 'pending',
  verified_at timestamptz,
  jurisdiction text,                       -- the state/country law that applied
  approves_orders boolean not null default true,
  created_at timestamptz not null default now()
);

create table consent_appeals (
  id uuid primary key default gen_random_uuid(),
  teen_id uuid not null references profiles (id) on delete cascade,
  documents text[] not null default '{}',  -- storage paths
  decision text,
  decided_at timestamptz,
  -- Appeal documents are deleted 30 days after the decision unless the law requires keeping them longer.
  -- (Kept by the trigger below: timestamptz + interval is not immutable, so it can't be a generated column.)
  delete_after timestamptz,
  created_at timestamptz not null default now()
);

create or replace function consent_appeals_retention() returns trigger language plpgsql as $$
begin
  new.delete_after := case when new.decided_at is null then null else new.decided_at + interval '30 days' end;
  return new;
end $$;
create trigger consent_appeals_retention before insert or update on consent_appeals for each row execute function consent_appeals_retention();

-- ---------------------------------------------------------------------------
-- Looks, clips, pieces and tags
-- ---------------------------------------------------------------------------
create table looks (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references profiles (id) on delete cascade,
  caption text not null default '',
  tags text[] not null default '{}',
  template text,
  visibility visibility not null default 'public',
  memorial boolean not null default false,           -- the box on the pieces screen, or detected from text
  gifted boolean not null default false,             -- "Gifted / paid partnership" at the top of the caption
  sound_source sound_source,
  sound_id text,
  height_cm int,
  size_worn text,
  fit text,
  created_at timestamptz not null default now()
);

-- Memorial content is private only. Keep a look private if its caption or tags
-- mention RIP, a death or a celebration of life, even when the box was left unticked.
create or replace function is_memorial_text(t text) returns boolean language sql immutable as $$
  select t ~* '(\mrip\M|\mr\.i\.p\.?|rest in (peace|power)|in loving memory|in memory of|in memoriam|\mmemorial\M|celebration of life|passed (away|on)|passing of|\mfuneral\M|wake for|\mobituary\M|gone too soon|forever in our hearts|fly high|long live|sleep well|death of|\mmourn|\mgrie(f|ving)|tribute to|homegoing|#rip|#restinpeace|#inlovingmemory|#celebrationoflife|#gonetoosoon)'
$$;

create or replace function looks_memorial_guard() returns trigger language plpgsql as $$
begin
  if new.memorial or is_memorial_text(coalesce(new.caption, '') || ' ' || array_to_string(new.tags, ' ')) then
    new.memorial := true;
    new.visibility := 'private';
    new.gifted := false;
  end if;
  return new;
end $$;
create trigger looks_memorial_guard before insert or update on looks for each row execute function looks_memorial_guard();

create table clips (
  id uuid primary key default gen_random_uuid(),
  look_id uuid not null references looks (id) on delete cascade,
  angle text not null check (angle in ('Front', 'Walk', 'Sit', '3/4', 'Back', 'Detail')),
  storage_path text not null,
  duration_ms int not null default 0,
  position int not null default 0
);

create table sellers (
  id uuid primary key references profiles (id) on delete cascade,
  business_name text not null,
  inform_act_verified boolean not null default false,   -- INFORM Act business details confirmed
  stripe_account_id text,
  plan text not null default 'Free' check (plan in ('Free', 'Pro')),
  pro_trial_used boolean not null default false,        -- 14-day trial, one per business
  founding_until timestamptz,                           -- Pro free for 3 or 6 months
  founding_waiver_until timestamptz,                    -- POSECLIP's 10% waived for the first 90 days
  created_at timestamptz not null default now()
);

create table pieces (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references sellers (id) on delete set null,   -- null for pieces not sold on Seller Hub
  brand text not null,
  name text not null,
  category text not null,
  price_cents int not null check (price_cents >= 0),
  fabric text,
  sizes text[] not null default '{}',
  fit_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table look_pieces (
  look_id uuid not null references looks (id) on delete cascade,
  piece_id uuid not null references pieces (id) on delete cascade,
  size_worn text,
  fit text check (fit in ('Runs small', 'True to size', 'Runs large')),
  earns_commission boolean not null default false,  -- the label always shows and can't be turned off
  primary key (look_id, piece_id)
);

create or replace function look_pieces_guard() returns trigger language plpgsql as $$
begin
  -- Memorial looks can't earn commission.
  if exists (select 1 from looks l where l.id = new.look_id and l.memorial) then
    new.earns_commission := false;
  end if;
  return new;
end $$;
create trigger look_pieces_guard before insert or update on look_pieces for each row execute function look_pieces_guard();

-- ---------------------------------------------------------------------------
-- Social
-- ---------------------------------------------------------------------------
create table follows (
  follower_id uuid not null references profiles (id) on delete cascade,
  followee_id uuid not null references profiles (id) on delete cascade,
  approved boolean not null default true,  -- false while a private account's request is pending
  created_at timestamptz not null default now(),
  primary key (follower_id, followee_id)
);

create table blocks (
  blocker_id uuid not null references profiles (id) on delete cascade,
  blocked_id uuid not null references profiles (id) on delete cascade,
  muted_only boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table look_views (
  viewer_id uuid not null references profiles (id) on delete cascade,
  look_id uuid not null references looks (id) on delete cascade,
  viewed_at timestamptz not null default now()
);
create index on look_views (viewer_id, viewed_at desc);

create table messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references profiles (id) on delete cascade,
  recipient_id uuid not null references profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- Under-18 accounts can only be messaged by people they follow; everyone honours blocks and the privacy setting.
create or replace function can_message(sender uuid, recipient uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from blocks b where (b.blocker_id = recipient and b.blocked_id = sender) or (b.blocker_id = sender and b.blocked_id = recipient))
     and case
       when p.age_band <> '18+' then exists (select 1 from follows f where f.follower_id = recipient and f.followee_id = sender and f.approved)
       when p.message_privacy = 'nobody' then false
       when p.message_privacy = 'following' then exists (select 1 from follows f where f.follower_id = recipient and f.followee_id = sender and f.approved)
       else true end
  from profiles p where p.id = recipient
$$;

-- ---------------------------------------------------------------------------
-- Orders and money
-- ---------------------------------------------------------------------------
create table orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references profiles (id) on delete restrict,
  seller_id uuid not null references sellers (id) on delete restrict,
  status order_status not null default 'placed',
  subtotal_cents int not null check (subtotal_cents >= 0),
  attributed_look_id uuid references looks (id) on delete set null,
  attributed_creator_id uuid references profiles (id) on delete set null,
  fit_verified boolean not null default false,
  delivered_at timestamptz,
  return_window_days int not null default 14 check (return_window_days between 14 and 30),
  created_at timestamptz not null default now()
);

-- Commission attribution: 30 days, last look viewed. No self-dealing.
create or replace function attribute_creator(p_buyer uuid, p_at timestamptz) returns uuid
language sql stable security definer set search_path = public as $$
  select l.author_id from look_views v join looks l on l.id = v.look_id
  where v.viewer_id = p_buyer and v.viewed_at between p_at - interval '30 days' and p_at
    and l.author_id <> p_buyer and not l.memorial and l.visibility = 'public'
  order by v.viewed_at desc limit 1
$$;

-- Seller Hub split: flat 20% (25% fit-verified). 10% creator + 10% POSECLIP when a
-- creator drove the sale; otherwise POSECLIP keeps the 20%. Card processing 2.9% + 30¢ on top.
create or replace function split_seller_hub_sale(sale_cents int, creator_drove boolean, founding_waiver boolean default false, fit_verified boolean default false)
returns table (fee_cents int, creator_cents int, poseclip_cents int, card_processing_cents int, designer_net_cents int)
language plpgsql immutable as $$
declare rate numeric := case when fit_verified then 0.25 else 0.20 end;
        fee int := round(sale_cents * rate);
        creator int := case when creator_drove then round(sale_cents * 0.10) else 0 end;
        pc int;
        card int := case when sale_cents > 0 then round(sale_cents * 0.029) + 30 else 0 end;
begin
  pc := fee - creator;
  if founding_waiver then pc := greatest(0, pc - round(sale_cents * 0.10)); end if;
  return query select creator + pc, creator, pc, card, sale_cents - creator - pc - card;
end $$;

create table payouts (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders (id) on delete cascade,
  payee_id uuid not null references profiles (id) on delete restrict,
  kind text not null check (kind in ('seller', 'creator', 'collab', 'angle_proof', 'resale')),
  amount_cents int not null check (amount_cents >= 0),
  held_cents int not null default 0,
  status payout_status not null default 'pending',
  -- Creator pay releases when that order's return window closes. Nothing is clawed back.
  release_at timestamptz,
  created_at timestamptz not null default now()
);

-- Runs as the definer: the seller who marks the order delivered has no insert right on payouts.
create or replace function schedule_creator_pay() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'delivered' and old.status <> 'delivered' and new.attributed_creator_id is not null then
    insert into payouts (order_id, payee_id, kind, amount_cents, release_at)
    select new.id, new.attributed_creator_id, 'creator', s.creator_cents, coalesce(new.delivered_at, now()) + make_interval(days => new.return_window_days)
    from split_seller_hub_sale(new.subtotal_cents, true, false, new.fit_verified) s;
  end if;
  return new;
end $$;
create trigger schedule_creator_pay after update on orders for each row execute function schedule_creator_pay();

create table tax_forms (
  owner_id uuid primary key references profiles (id) on delete cascade,
  form text not null check (form in ('W-9', 'W-8BEN')),
  on_file_at timestamptz not null default now()
);

-- Every cash-out is recorded so the available balance goes down.
create table cash_outs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles (id) on delete restrict,
  amount_cents int not null check (amount_cents > 0),
  method text not null check (method in ('bank', 'instant', 'apple')),
  created_at timestamptz not null default now()
);

-- Released payouts minus what has already been cashed out.
create or replace function available_balance_cents(p_user uuid) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select sum(amount_cents - held_cents) from payouts where payee_id = p_user and status = 'released'), 0)
       - coalesce((select sum(amount_cents) from cash_outs where owner_id = p_user), 0)
$$;

-- Creator cash-out: $100 minimum, W-9 (or W-8BEN) first.
create or replace function can_cash_out(p_user uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from tax_forms t where t.owner_id = p_user)
     and available_balance_cents(p_user) >= 10000
$$;

-- Cash out: checks the gate and the balance inside one transaction and records the ledger row.
create or replace function cash_out(p_amount_cents int, p_method text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  perform 1 from profiles where id = auth.uid() for update;
  if not can_cash_out(auth.uid()) then raise exception 'W-9 first and a $100 minimum'; end if;
  if p_amount_cents < 10000 or p_amount_cents > available_balance_cents(auth.uid()) then raise exception 'Amount is outside the available balance'; end if;
  insert into cash_outs (owner_id, amount_cents, method) values (auth.uid(), p_amount_cents, p_method) returning id into v_id;
  return v_id;
end $$;

-- ---------------------------------------------------------------------------
-- Row-level security on every table
-- ---------------------------------------------------------------------------
alter table profiles enable row level security;
alter table reserved_usernames enable row level security;
alter table access_codes enable row level security;
alter table parent_consents enable row level security;
alter table consent_appeals enable row level security;
alter table looks enable row level security;
alter table clips enable row level security;
alter table sellers enable row level security;
alter table pieces enable row level security;
alter table look_pieces enable row level security;
alter table follows enable row level security;
alter table blocks enable row level security;
alter table look_views enable row level security;
alter table messages enable row level security;
alter table orders enable row level security;
alter table payouts enable row level security;
alter table tax_forms enable row level security;
alter table cash_outs enable row level security;

create policy "profiles are public to read" on profiles for select using (true);
create policy "own profile" on profiles for insert with check (id = auth.uid());
create policy "edit own profile" on profiles for update using (id = auth.uid());
create policy "reserved list readable" on reserved_usernames for select using (true);
create policy "own codes" on access_codes for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "teen or parent consent" on parent_consents for select using (teen_id = auth.uid());
create policy "teen appeals" on consent_appeals for all using (teen_id = auth.uid()) with check (teen_id = auth.uid());

-- Memorial looks never appear anywhere but to their poster. Private looks likewise.
-- Followers-only looks need an approved follow. Blocked viewers see nothing from the blocker.
create policy "read looks" on looks for select using (
  author_id = auth.uid()
  or (not memorial and visibility = 'public'
      and not exists (select 1 from blocks b where b.blocker_id = looks.author_id and b.blocked_id = auth.uid()))
  or (not memorial and visibility = 'followers'
      and exists (select 1 from follows f where f.follower_id = auth.uid() and f.followee_id = looks.author_id and f.approved))
);
create policy "write own looks" on looks for insert with check (author_id = auth.uid());
create policy "edit own looks" on looks for update using (author_id = auth.uid());
create policy "delete own looks" on looks for delete using (author_id = auth.uid());

create policy "clips follow looks" on clips for select using (exists (select 1 from looks l where l.id = clips.look_id));
create policy "own clips" on clips for all using (exists (select 1 from looks l where l.id = clips.look_id and l.author_id = auth.uid()))
  with check (exists (select 1 from looks l where l.id = clips.look_id and l.author_id = auth.uid()));

create policy "sellers public" on sellers for select using (true);
create policy "own seller" on sellers for all using (id = auth.uid()) with check (
  id = auth.uid() and exists (select 1 from profiles p where p.id = auth.uid() and p.age_band = '18+')  -- selling is 18+
);
create policy "pieces public" on pieces for select using (true);
create policy "seller pieces" on pieces for all using (seller_id = auth.uid()) with check (seller_id = auth.uid());
create policy "look pieces follow looks" on look_pieces for select using (exists (select 1 from looks l where l.id = look_pieces.look_id));
create policy "own look pieces" on look_pieces for all using (exists (select 1 from looks l where l.id = look_pieces.look_id and l.author_id = auth.uid()))
  with check (exists (select 1 from looks l where l.id = look_pieces.look_id and l.author_id = auth.uid()));

create policy "follows visible" on follows for select using (follower_id = auth.uid() or followee_id = auth.uid());
create policy "follow" on follows for insert with check (follower_id = auth.uid());
create policy "unfollow" on follows for delete using (follower_id = auth.uid() or followee_id = auth.uid());
create policy "approve follow" on follows for update using (followee_id = auth.uid()) with check (followee_id = auth.uid());
create policy "own blocks" on blocks for all using (blocker_id = auth.uid()) with check (blocker_id = auth.uid());
create policy "own views" on look_views for all using (viewer_id = auth.uid()) with check (viewer_id = auth.uid());

create policy "read own threads" on messages for select using (sender_id = auth.uid() or recipient_id = auth.uid());
create policy "send if allowed" on messages for insert with check (sender_id = auth.uid() and can_message(auth.uid(), recipient_id));

create policy "own orders" on orders for select using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "place order" on orders for insert with check (buyer_id = auth.uid());
create policy "seller updates order" on orders for update using (seller_id = auth.uid());
create policy "own payouts" on payouts for select using (payee_id = auth.uid());
create policy "own tax form" on tax_forms for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "own cash-outs" on cash_outs for select using (owner_id = auth.uid());  -- writes go through cash_out()
