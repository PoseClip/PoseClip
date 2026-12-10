\set ON_ERROR_STOP on
-- Users
insert into auth.users (id) values ('00000000-0000-0000-0000-000000000001'), ('00000000-0000-0000-0000-000000000002'), ('00000000-0000-0000-0000-000000000003');
insert into profiles (id, username, display_name, birthday, waitlisted) values
  ('00000000-0000-0000-0000-000000000001', 'noor.wears', 'Noor', '1996-03-02', false),
  ('00000000-0000-0000-0000-000000000002', 'maisonverre', 'Maison Verre', '1990-01-01', false),
  ('00000000-0000-0000-0000-000000000003', 'newbie', 'New Member', '2000-01-01', true);
-- 1 under-16 refused
do $$ begin
  begin
    insert into profiles (id, username, display_name, birthday) values (gen_random_uuid(), 'kid', 'Kid', current_date - interval '15 years');
    raise exception 'FAIL: under-16 profile was accepted';
  exception when check_violation then raise notice 'ok: under-16 refused'; end;
end $$;
-- 2 reserved username refused
do $$ begin
  begin
    insert into profiles (id, username, display_name, birthday) values (gen_random_uuid(), 'stiqhy', 'X', '1990-01-01');
    raise exception 'FAIL: reserved username accepted';
  exception when unique_violation then raise notice 'ok: reserved username refused'; end;
end $$;
-- 3 memorial guard
insert into looks (id, author_id, caption, visibility) values ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Cream tailoring, in loving memory of Nan', 'public');
do $$ declare v visibility; m boolean; begin
  select visibility, memorial into v, m from looks where id = '10000000-0000-0000-0000-000000000001';
  if v <> 'private' or not m then raise exception 'FAIL: memorial look not private (% %)', v, m; end if;
  raise notice 'ok: memorial text forces private';
end $$;
-- 4 fee split
do $$ declare r record; begin
  select * into r from split_seller_hub_sale(32500, true);
  if r.fee_cents <> 6500 or r.creator_cents <> 3250 or r.poseclip_cents <> 3250 or r.card_processing_cents <> 973 or r.designer_net_cents <> 32500-6500-973 then
    raise exception 'FAIL: split %', r; end if;
  select * into r from split_seller_hub_sale(32500, false);
  if r.creator_cents <> 0 or r.poseclip_cents <> 6500 then raise exception 'FAIL: no-creator split %', r; end if;
  raise notice 'ok: 20%% split, 2.9%% + 30c on top';
end $$;
-- 5 seller + order + payout trigger under the seller's RLS
insert into sellers (id, business_name) values ('00000000-0000-0000-0000-000000000002', 'Maison Verre');
insert into orders (id, buyer_id, seller_id, subtotal_cents, attributed_creator_id, status) values
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 32500, '00000000-0000-0000-0000-000000000001', 'shipped');
do $$ begin if not exists (select 1 from pg_roles where rolname = 'app_user') then create role app_user nologin; end if; end $$;
grant usage on schema public to app_user;
grant select, insert, update, delete on all tables in schema public to app_user;
grant execute on all functions in schema public to app_user;
set role app_user;
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000002';
update orders set status = 'delivered', delivered_at = now() where id = '20000000-0000-0000-0000-000000000001';
reset role;
do $$ declare c int; a int; begin
  select count(*), max(amount_cents) into c, a from payouts where order_id = '20000000-0000-0000-0000-000000000001' and kind = 'creator';
  if c <> 1 or a <> 3250 then raise exception 'FAIL: creator payout % %', c, a; end if;
  raise notice 'ok: seller marking delivered schedules the $32.50 creator payout';
end $$;
-- 6 invite redemption: anonymous refused, waitlisted member admitted once
insert into access_codes (code, owner_id) values ('ABC234', '00000000-0000-0000-0000-000000000001');
set role app_user;
set request.jwt.claim.sub = '';
select case when redeem_access_code('abc234') then 'FAIL: anonymous redeemed' else 'ok: anonymous refused' end;
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000003';
select case when redeem_access_code('abc234') then 'ok: waitlisted member admitted' else 'FAIL: member refused' end;
select case when redeem_access_code('abc234') then 'FAIL: redeemed twice' else 'ok: second redemption refused' end;
reset role;
select 'used = ' || used from access_codes where code = 'ABC234';
-- 7 cash-out ledger
update payouts set status = 'released' where order_id = '20000000-0000-0000-0000-000000000001';
insert into payouts (order_id, payee_id, kind, amount_cents, status) values ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'collab', 20000, 'released');
select case when can_cash_out('00000000-0000-0000-0000-000000000001') then 'FAIL: cash-out without W-9' else 'ok: W-9 first' end;
insert into tax_forms (owner_id, form) values ('00000000-0000-0000-0000-000000000001', 'W-9');
select 'balance ' || available_balance_cents('00000000-0000-0000-0000-000000000001');
set role app_user;
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';
select cash_out(20000, 'bank') is not null as first_cash_out;
select 'balance after ' || available_balance_cents('00000000-0000-0000-0000-000000000001');
do $$ begin
  begin perform cash_out(10000, 'bank'); raise exception 'FAIL: second cash-out from $32.50 balance allowed';
  exception when others then if sqlerrm like 'FAIL%' then raise; end if; raise notice 'ok: second cash-out refused (%)', sqlerrm; end;
end $$;
reset role;
-- 8 under-18 messaging and selling
insert into auth.users (id) values ('00000000-0000-0000-0000-000000000004');
insert into profiles (id, username, display_name, birthday, waitlisted, role) values ('00000000-0000-0000-0000-000000000004', 'teen', 'Teen', current_date - interval '17 years', false, 'Designer');
select 'teen role = ' || role || ', consent = ' || consent from profiles where username = 'teen';
select case when can_message('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004') then 'FAIL: stranger can message teen' else 'ok: teen only messaged by people they follow' end;
set role app_user;
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000004';
do $$ begin
  begin insert into sellers (id, business_name) values ('00000000-0000-0000-0000-000000000004', 'Teen Co'); raise exception 'FAIL: teen became a seller';
  exception when others then if sqlerrm like 'FAIL%' then raise; end if; raise notice 'ok: selling is 18+ (%)', sqlerrm; end;
end $$;
reset role;
