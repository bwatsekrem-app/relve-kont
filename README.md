# Relve kont BSO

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
