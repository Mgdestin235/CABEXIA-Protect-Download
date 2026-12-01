// Démarrage : un seul onglet à la fois (sinon les dossiers pourraient s'écraser), puis cache hors connexion.
(function () {
  const etat = document.getElementById('etat');
  const dire = (texte, ms) => { etat.textContent = texte; if (ms) setTimeout(() => { etat.textContent = ''; }, ms); };

  function demarrer() {
    const s = document.createElement('script');
    s.src = 'flutter_bootstrap.js';
    document.body.appendChild(s);
    if (!('serviceWorker' in navigator)) return dire('Ce navigateur ne permet pas l’usage hors connexion.', 8000);
    dire('Préparation du mode hors connexion : gardez Internet…');
    navigator.serviceWorker.register('sw.js')
      .then((r) => {
        const w = r.installing || r.waiting;
        if (w) w.addEventListener('statechange', () => {
          if (w.state === 'redundant') dire('Mode hors connexion non prêt : rechargez la page avec Internet.', 15000);
        });
        return navigator.serviceWorker.ready;
      })
      .then(() => dire('✓ Prêt : fonctionne maintenant sans connexion.', 7000))
      .catch(() => dire('Mode hors connexion indisponible.', 10000));
  }

  if (!navigator.locks) return demarrer();
  navigator.locks.request('cabexia-protect', { ifAvailable: true }, (verrou) => {
    if (!verrou) return dire('CABEXIA Protect est déjà ouvert dans un autre onglet. Fermez-le puis rechargez cette page.');
    demarrer();
    return new Promise(() => {}); // verrou conservé tant que l'onglet reste ouvert
  });
})();
