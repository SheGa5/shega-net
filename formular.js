/* Odeslani kontaktniho formulare.
 *
 * GitHub Pages je jen staticky web - nic tu nebezi, takze formular posila data
 * na server Wokace na Renderu, ktery uz umi odesilat maily pres Gmail. Zadna
 * tretí strana, zadne poplatky.
 *
 * Kdyz je server studeny (Render ho po necinnosti uspi), prvni odpoved muze
 * trvat i pul minuty. Proto tlacitko hlasi "Sending…" a ceka trpelive; mlcici
 * formular by clovek zmackl petkrat a odesel. */
(function () {
  var ENDPOINT = 'https://motolmixfusion-pos.onrender.com/api/shega/kontakt';

  var form = document.getElementById('formular');
  var stav = document.getElementById('stav');
  if (!form || !stav) return;

  function hlaska(text, trida) {
    stav.textContent = text;
    stav.className = 'formular-stav' + (trida ? ' ' + trida : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });

    // Vlastni kontrola misto prohlizecove: hlaska ma byt na jednom miste a
    // anglicky, ne v jazyce prohlizece navstevnika.
    if (!data.jmeno || !data.prijmeni) return hlaska('Please fill in your name.', 'chyba');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return hlaska('Please check your email address.', 'chyba');
    if (!data.tema) return hlaska('Please choose what your message is about.', 'chyba');

    var tlacitko = form.querySelector('button[type=submit]');
    tlacitko.disabled = true;
    hlaska('Sending…');

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.error || 'Server returned ' + r.status);
        return j;
      });
    }).then(function () {
      form.reset();
      hlaska('Thank you — your message is on its way. We usually reply within one business day.', 'ok');
    }).catch(function (err) {
      // Mail jako zachranna brzda: kdyz server nebezi, at se clovek ma jak ozvat.
      hlaska('Sorry, sending failed (' + err.message + '). Please write to '
        + 'shega.consulting.ltd@gmail.com instead.', 'chyba');
    }).then(function () {
      tlacitko.disabled = false;
    });
  });
})();
