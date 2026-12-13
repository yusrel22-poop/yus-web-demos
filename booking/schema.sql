-- Supabase schema for the Sharp & Co. booking demo (project: portfolio-booking-demo)
create table public.bookings (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 80),
  phone text not null check (phone ~ '^[0-9+() -]{6,20}$'),
  service text not null check (service in ('Haircut','Haircut + beard','Beard trim','Kids cut')),
  booking_date date not null check (booking_date >= current_date and booking_date <= current_date + 60),
  booking_time time not null check (booking_time between '10:00' and '20:00'),
  notes text check (notes is null or char_length(notes) <= 300),
  constraint one_booking_per_slot unique (booking_date, booking_time)
);

alter table public.bookings enable row level security;

-- Public key may only insert. No select/update/delete policy = nobody public can read or change bookings.
create policy "public can insert bookings" on public.bookings for insert to anon with check (true);
revoke all on public.bookings from anon, authenticated;
grant insert (customer_name, phone, service, booking_date, booking_time, notes) on public.bookings to anon;

-- Public helper: booked times for one date, without personal data.
create or replace function public.taken_slots(d date)
returns setof time language sql stable security definer set search_path = '' as $$
  select b.booking_time from public.bookings b where b.booking_date = d order by 1;
$$;
revoke all on function public.taken_slots(date) from public, authenticated;
grant execute on function public.taken_slots(date) to anon;
