/* Système de transition – Service Contrôle · ekran akèy « Hello, … » + non moun ki konekte a nan ba anlè a.
   Paj la rele scAkey(sb) lè sesyon an louvri. Ekran akèy la parèt yon fwa pa koneksyon (sessionStorage). */
(function () {
  const VU = 'sc_akey_vu';
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inisyal = (n) => String(n || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m[0].toUpperCase()).join('') || '🙂';
  const JOU = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const MWA = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  let mwen = null;

  function chip(m) {
    const av = document.getElementById('mAv'), no = document.getElementById('mNon'), wo = document.getElementById('mWol');
    if (av) av.textContent = inisyal(m && m.non);
    if (no) no.textContent = (m && m.non) || '';
    if (wo) wo.textContent = (m && m.wol) || '';
  }

  function ekran(m) {
    const d = new Date(), h = d.getHours();
    const salye = h < 18 ? 'Bonjour' : 'Bonsoir';
    const prenon = m && m.non ? String(m.non).trim() : '';
    const el = document.createElement('div');
    el.id = 'akey'; el.setAttribute('role', 'status'); el.title = 'Cliquer pour continuer';
    el.innerHTML = `<div class="ak">
      <div class="ak-av">${esc(inisyal(prenon))}</div>
      <h1>Hello${prenon ? ', ' + esc(prenon) : ''} <span class="wave">👋</span></h1>
      <p>${salye} ! Bienvenue sur <b>Système de transition</b> – Service Contrôle.</p>
      <p style="margin-top:4px;font-size:14px">${JOU[d.getDay()]} ${d.getDate()} ${MWA[d.getMonth()]} ${d.getFullYear()}</p>
      ${m && m.wol ? `<span class="ak-wol">${esc(m.wol)}</span>` : ''}
      <div class="ak-bar"><i></i></div><small>Cliquez pour continuer</small></div>`;
    document.body.appendChild(el);
    let fini = false;
    const ale = () => { if (fini) return; fini = true; el.classList.add('ale'); setTimeout(() => el.remove(), 500); };
    el.addEventListener('click', ale);
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter') { ale(); document.removeEventListener('keydown', k); } });
    setTimeout(ale, 2400);
  }

  window.scAkey = async function (sb) {
    let montre = false;
    try { montre = !sessionStorage.getItem(VU); sessionStorage.setItem(VU, '1'); } catch (e) {}
    // kouvèti pandan n ap chèche non an (pou paj la pa klignote anba a)
    let kouv = null;
    if (montre) { kouv = document.createElement('div'); kouv.id = 'akey'; document.body.appendChild(kouv); }
    if (!mwen) {
      try {
        const r = await Promise.race([sb.rpc('releve_mwen'), new Promise((ok) => setTimeout(() => ok({ data: null }), 2500))]);
        mwen = (r && r.data) || null;
      } catch (e) { mwen = null; }
    }
    chip(mwen);
    if (kouv) kouv.remove();
    if (montre) ekran(mwen);
  };


  // Bouton « afficher / masquer le mot de passe » sur paj koneksyon an (tout paj yo)
  const ZYE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ZYE_F = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a10.7 10.7 0 0 0 5.4-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  function modpasZye() {
    document.querySelectorAll('#login input[type=password]').forEach((inp) => {
      if (inp.dataset.zye) return; inp.dataset.zye = '1';
      const w = document.createElement('span'); w.className = 'mdp'; inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mdp-b';
      const mete = (vizib) => { inp.type = vizib ? 'text' : 'password'; b.innerHTML = vizib ? ZYE_F : ZYE; const t = vizib ? 'Masquer le mot de passe' : 'Afficher le mot de passe'; b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', String(vizib)); };
      b.onclick = () => { const pos = inp.selectionStart; mete(inp.type === 'password'); inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {} };
      mete(false); w.appendChild(b);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', modpasZye); else modpasZye();
  // Dekonekte → pwochen koneksyon an ap montre ekran akèy la ankò
  document.addEventListener('click', (e) => { if (e.target && e.target.closest && e.target.closest('#btnOut')) { try { sessionStorage.removeItem(VU); } catch (er) {} mwen = null; } }, true);
})();
