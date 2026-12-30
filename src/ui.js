(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  var eurTxt = function (c) { return '€' + fmt.format(euroInteri(c)); };
  var eur = function (c) { return '<span class="nw">' + eurTxt(c) + '</span>'; };
  var pct = function (r) { return String(r[0] * 100 / r[1]).replace(/\.?0+$/, '') + '%'; };
  var toccati = {};

  // Accetta «250,000», «250000», «250,000.50» e la forma italiana «250.000», «250.000,50», «800,50».
  function numero(raw) {
    var s = String(raw).replace(/[\s€]/g, '');
    if (s === '') return null;
    if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s)) s = s.replace(/,/g, '');
    else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
    return /^-?\d+(\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
  }
  var MSG = {
    prezzo: ['Enter the purchase price, above zero.', '250,000'],
    rendita: ['Enter the rendita catastale, above zero. If you do not have it yet, ask the seller or the agency.', '800']
  };
  function campo(id) {
    var el = $(id), v = numero(el.value), msg = '';
    if (v === null || (!isNaN(v) && v <= 0)) msg = MSG[id][0];
    else if (isNaN(v)) msg = 'Use numbers only, for example ' + MSG[id][1] + '.';
    else if (v > 1e9) msg = 'This amount is too large. Check the number of zeros.';
    var mostra = !!msg && (toccati[id] || v !== null);
    el.setAttribute('aria-invalid', mostra ? 'true' : 'false');
    $('e-' + id).hidden = !mostra;
    if ($('e-' + id).textContent !== (mostra ? msg : '')) $('e-' + id).textContent = mostra ? msg : '';
    return msg ? null : v;
  }
  var radio = function (n) { var r = document.querySelector('input[name=' + n + ']:checked'); return r ? r.value : null; };
  var elenco = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };

  function risultato(r, i) {
    var h = [], m = r.main, reg = r.regime === 'registration';
    var oggi = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date());
    h.push('<div class="print-only riepilogo"><strong>Summary, ' + oggi + '.</strong> You entered: purchase price ' + eur(r.priceCent) + ', rendita catastale ' + eur(r.renditaCent) +
      ', ' + (i.firstHome ? 'first home (your answer)' : 'not a first home') + ', ' + (reg ? 'private seller' : 'builder or developer, sale with VAT') + '.</div>');
    h.push('<p class="big" id="r-tasse">Taxes and fixed charges: ' + eur(r.taxesTotalCent) + '</p>');
    h.push('<p class="sheet-note">Exact on the figures you entered. ' + (reg ? 'Registration tax on the cadastral value, plus two fixed charges.' : 'VAT on the price, plus three fixed charges.') + '</p>');
    h.push('<p class="big range" id="r-totale">Estimated total to buy: <span class="nw" id="r-tot-lo">' + eurTxt(r.grandTotal.lowCent) + '</span> – <span class="nw" id="r-tot-hi">' + eurTxt(r.grandTotal.highCent) + '</span></p>');
    h.push('<p class="sheet-note">Price + taxes + notary. A range, because notary fees are freely set. The agency fee is not included.</p>');
    if (i.firstHome) h.push('<div class="avv"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><p id="r-prima">First-home benefits have conditions — including, for buyers moving from abroad, transferring your residence to Italy within 18 months of the deed, and not owning another home bought with the same benefits. This page applies the rates to the answer you gave; your notary confirms that you qualify.</p></div>');

    h.push('<h2>Line by line</h2>');
    if (reg) h.push('<p class="spiega" id="r-pv">Buying from a private seller, Italy lets you pay the registration tax on the cadastral value — usually well below the price — instead of on the price itself. That is why the tax below is smaller than the percentage of the price you may have expected.</p>');
    var righe = [['Purchase price', 'What you pay the seller', r.priceCent]];
    if (reg) {
      var molt = i.firstHome ? DATI.registro.moltiplicatorePrima : DATI.registro.moltiplicatoreSeconda;
      var nota = pct(m.rate) + ' of the cadastral value ' + eur(m.baseCent) + ' (rendita ' + eur(r.renditaCent) + ' × 1.05 × ' + molt + '), not of the price';
      if (m.minimoApplicato) nota += '. That gives ' + eur(m.arrotCent) + ', below the legal minimum, so the minimum of ' + eur(m.amountCent) + ' applies';
      righe.push(['Registration tax (imposta di registro)', nota, m.amountCent]);
      righe.push(['Mortgage registry tax (imposta ipotecaria)', 'Fixed amount', r.fixed[0].amountCent]);
      righe.push(['Cadastral tax (imposta catastale)', 'Fixed amount', r.fixed[1].amountCent]);
    } else {
      righe.push(['VAT (IVA)', pct(m.rate) + ' of the price ' + eur(m.baseCent) + (i.firstHome ? ', first-home rate' : ''), m.amountCent]);
      righe.push(['Registration tax (imposta di registro)', 'Fixed amount with VAT', r.fixed[0].amountCent]);
      righe.push(['Mortgage registry tax (imposta ipotecaria)', 'Fixed amount with VAT', r.fixed[1].amountCent]);
      righe.push(['Cadastral tax (imposta catastale)', 'Fixed amount with VAT', r.fixed[2].amountCent]);
    }
    h.push('<div class="tbl-wrap"><table class="voci"><caption class="sr-titolo">Purchase costs line by line</caption><thead><tr><th scope="col">Item</th><th scope="col" class="v">Amount</th></tr></thead><tbody>');
    righe.forEach(function (x) { h.push('<tr><th scope="row">' + x[0] + '<small>' + x[1] + '</small></th><td class="v">' + eur(x[2]) + '</td></tr>'); });
    h.push('<tr class="strong"><th scope="row">Taxes and fixed charges</th><td class="v">' + eur(r.taxesTotalCent) + '</td></tr>');
    h.push('<tr class="nota"><th scope="row">Notary fees (notaio) — estimate<small>Fee and deed expenses, with VAT on the fee; the taxes above are listed separately. The range allows for the interpreter and the translation of the deed, which a buyer who does not understand Italian legally needs when signing.</small></th><td class="v">' + eur(r.notary.lowCent) + ' – ' + eur(r.notary.highCent) + '</td></tr>');
    h.push('<tr class="strong"><th scope="row">Estimated total to buy</th><td class="v">' + eur(r.grandTotal.lowCent) + ' – ' + eur(r.grandTotal.highCent) + '</td></tr>');
    h.push('</tbody></table></div>');
    h.push('<p class="fee" id="r-fee">Agency fee: terms agreed in advance, together and in writing. It is not included in the totals above because it is set case by case before any commitment.</p>');

    h.push('<div class="oha imu"><h2>Every year after you buy: IMU</h2>');
    if (r.imu.mainHome) h.push('<p class="grande" id="r-imu">€0 a year as your main home — unless the home is in a luxury cadastral category (A/1, A/8 or A/9)</p>');
    else h.push('<p class="grande" id="r-imu">' + eur(r.imu.amountCent) + ' a year</p><p><strong>' + pct(r.imu.rate) + ', the Vicenza rate for ' + DATI.imu.anno + '</strong>, applied to the IMU value ' + eur(r.imu.baseCent) + ' (rendita ' + eur(r.renditaCent) + ' × 1.05 × 160).</p>');
    h.push('<p>IMU is the annual municipal property tax. The rate is the Municipality of Vicenza rate for 2026 and does not apply to other towns. It is a yearly cost, so it is not part of the total to buy.</p></div>');
    return h.join('');
  }

  var ultimo = null, prima = true, totPrec = null;
  var annunciaT; function annuncia(t) { clearTimeout(annunciaT); annunciaT = setTimeout(function () { $('stato').textContent = t; }, 600); }
  function render() {
    var p = campo('prezzo'), q = campo('rendita'), pr = radio('prima'), vd = radio('vend'), html, r = null, testo;
    if (p === null || q === null || !pr || !vd) {
      var err = function (id) { return $(id).getAttribute('aria-invalid') === 'true'; };
      var correggi = [err('prezzo') && 'the purchase price', err('rendita') && 'the rendita catastale'].filter(Boolean);
      var manca = [p === null && !err('prezzo') && 'the purchase price', q === null && !err('rendita') && 'the rendita catastale', !pr && 'whether it will be your first home', !vd && 'the type of seller'].filter(Boolean);
      testo = correggi.length ? 'To see the result, correct ' + elenco(correggi) + (manca.length ? ', then add ' + elenco(manca) : '') + '.' : 'To see what you will actually pay, add ' + elenco(manca) + '.';
      html = '<p class="invito">' + testo + '</p>';
      prima = true; $('res').classList.remove('reveal'); $('btn-print').hidden = true;
    } else {
      var i = { price: p, rendita: q, firstHome: pr === 'si', seller: vd };
      r = calcola(i);
      html = risultato(r, i); $('btn-print').hidden = false;
      testo = 'Taxes and fixed charges ' + eurTxt(r.taxesTotalCent) + '. Estimated total to buy ' + eurTxt(r.grandTotal.lowCent) + ' to ' + eurTxt(r.grandTotal.highCent) + '.';
    }
    if (html === ultimo) return;
    var primoAvvio = ultimo === null;
    ultimo = html; $('res').innerHTML = html;
    if (r && window.GBMotion) {
      // Ogni ridisegno riparte dalla cifra mostrata in quell'istante; prima del primo fotogramma la cella mostra il valore di partenza.
      var cur = totPrec || (totPrec = [0, 0]);
      [['r-tot-lo', r.grandTotal.lowCent], ['r-tot-hi', r.grandTotal.highCent]].forEach(function (x, k) {
        var el = $(x[0]), da = cur[k];
        el.textContent = eurTxt(Math.round(da));
        GBMotion.animateNumber(el, x[1], { from: da, format: function (v) { cur[k] = v; return eurTxt(Math.round(v)); } });
      });
    } else if (!r) totPrec = null;
    if (r && prima) { $('res').classList.add('reveal'); prima = false; }
    if (!primoAvvio) annuncia(testo);
  }
  $('f').addEventListener('input', render);
  $('f').addEventListener('change', render);
  $('f').addEventListener('focusout', function (e) { if (e.target.type === 'text') { toccati[e.target.id] = true; render(); } });
  $('f').addEventListener('submit', function (e) { e.preventDefault(); });
  $('btn-print').addEventListener('click', function () { window.print(); });
  render();

  // Altezza dinamica nell'iframe — stesso protocollo delle utility pubblicate
  (function () {
    if (window.parent === window) return;
    var last = 0;
    var send = function () {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height && height !== last) { last = height; window.parent.postMessage({ source: 'gb-calcolatore', type: 'height', height: height }, '*'); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', send); send();
  })();
})();
