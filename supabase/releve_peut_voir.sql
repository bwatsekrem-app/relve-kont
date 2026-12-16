-- Migrasyon "releve_aks_kontwole_ak_admin_grandon" (deja aplike sou Supabase, 16 des 2026).
-- Ki moun ki ka wè relve kont : profiles.role 1 (Admin), 2 (Managers), 7 (Controleur),
-- oswa admin aktif nan grandon_ajan.
create or replace function public.releve_peut_voir()
returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.role in (1, 2, 7))
      or exists (select 1 from public.grandon_ajan g where g.user_id = auth.uid() and g.actif and g.role = 'admin')
$$;
revoke all on function public.releve_peut_voir() from public;
grant execute on function public.releve_peut_voir() to authenticated;

-- dashboard_releve(uuid,date,date) ak dashboard_kont_chache(text) :
-- chèk "if not public.migration_is_validator() then" ranplase pa "if not public.releve_peut_voir() then".
