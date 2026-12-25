-- Optional answer to "How did you hear about us?" on the seller form.
-- Safe to run before the site is updated: older forms simply leave it empty.
alter table public.leads add column if not exists heard_from text;

create or replace function public.submit_lead(p jsonb, p_client text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_ref text;
begin
  if not public.hit_rate_limit('lead:' || coalesce(p_client, 'unknown'), 5, interval '1 hour') then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into public.leads (
    state, area, property_type, bedrooms, year_built, condition, occupancy,
    title_documents, asking_price_ngn, timeline, reason, photo_paths,
    full_name, phone, whatsapp, email, country, contact_pref, consent, heard_from
  ) values (
    p->>'state', p->>'area', p->>'property_type',
    (p->>'bedrooms')::int, (p->>'year_built')::int,
    p->>'condition', p->>'occupancy',
    coalesce(array(select jsonb_array_elements_text(p->'title_documents')), '{}'),
    (p->>'asking_price_ngn')::bigint, p->>'timeline', p->>'reason',
    coalesce(array(select jsonb_array_elements_text(p->'photo_paths')), '{}'),
    p->>'full_name', p->>'phone', p->>'whatsapp', p->>'email',
    p->>'country', p->>'contact_pref', coalesce((p->>'consent')::boolean, false),
    p->>'heard_from'
  )
  returning ref into new_ref;

  return new_ref;
end;
$$;

revoke all on function public.submit_lead(jsonb, text) from public;
grant execute on function public.submit_lead(jsonb, text) to anon, authenticated;
