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

  // Dekonekte → pwochen koneksyon an ap montre ekran akèy la ankò
  document.addEventListener('click', (e) => { if (e.target && e.target.closest && e.target.closest('#btnOut')) { try { sessionStorage.removeItem(VU); } catch (er) {} mwen = null; } }, true);
})();
