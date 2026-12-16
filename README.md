# Système de transition – Service Contrôle

Ansyen non : Relve kont BSO.

Paj relve kont kliyan Bwat Sekrèm (BSO). Se paj « Relve kont » dashboard v24 la, poukont li.

- Koneksyon : 8 chif telefòn (aplikasyon ajan an), non itilizatè (sistèm kontwòl la) oswa imèl.
- Ki moun ki ka wè relve yo : admin (1), manadjè (2) ak kontwolè (7) nan `profiles`, ak admin aktif nan `grandon_ajan`.
  Règ sa a se fonksyon `releve_peut_voir()` nan Supabase (gade `supabase/releve_peut_voir.sql`).
- Chache yon kont pa nimewo (A-BSG-NC0032, NC0032, CN-VFMJV-YNL) oswa pa non kliyan.
- Wè relve a pa peryòd, epi enprime l.
- Ou ka louvri yon kont dirèkteman : `index.html?kont=A-BSI-MV16529`

Done yo soti nan Supabase (fonksyon `dashboard_kont_chache` ak `dashboard_releve`).

## Relve kredi (`kredi/`)

Paj `kredi/` montre relve yon kont kredi : montan prete, total pou remèt, sa ki deja peye, vèsman ki fèt ak sa ki atann (reta oswa davans), epi chak peman, penalite ak extourne.
Lyen dirèk : `kredi/?kont=A-SC-HR01146`. Menm koneksyon ak menm dwa aksè ak paj epay la.
Fonksyon Supabase : `dashboard_kredi_chache` ak `dashboard_releve_kredi` (gade `supabase/releve_kredi.sql`).

## Jounen ajan (`jounen/`)

Chak tranzaksyon (epay + kredi) ajan yo pase nan yon jounen.
- Filtè : dat (‹ › pou jou anvan/apre ki gen tranzaksyon), ajan, tip kont (Tout / Epay / Kredi).
- Rechèch nan lis la (kont, kliyan, tip, montan…).
- Rezime pa ajan : depo, retrè, frè, peman kredi, kolekte, premye ak dènye lè, ekar.
- Lyen dirèk : `jounen/?dat=2026-12-15&ajan=Agenor&tip=kredi`
- Fonksyon Supabase : `dashboard_jounen_ajan(p_dat date)` (gade `supabase/jounen_ajan.sql`).

## San kanè ak konparezon Airtable

- **📒 San kanè** : tranzaksyon ajan an make « kliyan an peye san kanè » nan aplikasyon an (tab `grandon_san_kane`, menm ID ak tranzaksyon an). « antre » = yon ajan konfime li antre nan kanè a apre.
- **Airtable** : fonksyon Edge `solde-airtable` (li sèlman) bay solde Airtable kont yo : epay = `Solde Definitif` (baz Epargne, tab Compte Epargne), kredi = `Restant` (baz Credit Bwat Sekrem, tab Compte Credit). Paj yo konpare l ak solde Supabase kont lan jodi a : ✓ Korek / ✗ Pa korek.
  Kòd la sou Supabase : Edge Functions → `solde-airtable` (verify_jwt, tcheke `releve_peut_voir()`, sèvi ak sekrè `AIRTABLE_TOKEN`).

## Grandon (`grandon/`)

Kont Grandon yo (kategori « Grandon », kòd A-BSG-…) gen pwòp onglè yo ; onglè Epay la pa montre yo ankò
(si yo louvri yon kont Grandon sou Epay, paj la voye l sou onglè Grandon an).
- Rechèch : `dashboard_kont_chache(p_q, p_kat)` ak p_kat = 'epay' oswa 'grandon'.
- Airtable : baz « Programme Grandon », tab « Compte Grandon », kolòn « Solde Grandon Definitif ».
- Transactions (ansyen Journée agent) : filtè Tout / Epay / Grandon / Kredi, kat « Depo Grandon », kolòn Grandon nan rezime pa ajan.

## Design ak ekran akèy

- `assets/teme.css` : teme komen 4 paj yo (ba anlè, kat, tablo, paj koneksyon, ekran akèy). Li chaje apre stil chak paj.
- `assets/akey.js` : ekran « Hello, [non] 👋 » apre koneksyon (yon fwa pa sesyon) ak non + wòl moun nan nan ba anlè a.
  Non an soti nan fonksyon Supabase `releve_mwen()` (grandon_ajan.nom, sinon profiles).

## Rapprochement (`rapprochement/`)

Ansyen paj « Rapwochman BSO » (depo `bwatsekrem-app/ajan`, `ep-tes/rapwochman/pwod/`), mete nan Système de transition :
ba anlè ak koneksyon sit la (menm sesyon Supabase), ekran akèy, koulè sit la, tèks an fransè.
Se sèlman paj **Résumé**, **Par agent** (klike sou yon rubrik nan Résumé ouvri l, ak filtè Agents / Rubrique) ak **Agents** yo ki rete (Agents : konekte itilizatè Supabase ak non kolektè Airtable, `rapw_ajan_konekte` ; regroupe 2 non menm moun, `rapw_alias_mete`). Résumé (Total général pa rubrik : Supabase validé / en attente, Importation Globale, Données importées, Declaration Agent, Écart ;
filtè dat, ajan, regroupement A1-/Succu-, CSV, Imprimer). Lòt sou-onglè yo kache (kòd yo rete nan fichye a men yo pa ka louvri).
Fonksyon Supabase : `rapw_sentez`, `rapw_alias`, Edge `rapwochman-bso` (aksyon « sentez »).
Aksè : `rapw_aks()` = admin ak manadjè sèlman (kontwolè yo pa gen aksè : paj la gen aksyon ki ekri nan Airtable ak Supabase).

## Agents (`agents/`)

Lis moun ki gen kont sou aplikasyon ajan an (`grandon_ajan`) : rôle, service, statut, dat kont lan kreye (« sur l’app depuis »),
premye ak dènye tranzaksyon Supabase (san kopi istorik Airtable yo), kantite tranzaksyon épargne/Grandon ak crédit, dènye koneksyon, telefòn.
Filtè : rechèch, statut, rôle, service. Klike sou dènye tranzaksyon an pou louvri jounen ajan an nan « Transactions ».
Fonksyon Supabase : `dashboard_ajan_lis()` (gade `supabase/agents.sql`).
