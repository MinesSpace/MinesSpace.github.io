/* Accès au script de la trésorerie (Apps Script du compte de l'asso).
   credentials: 'omit' est essentiel : sans lui, Google affiche « Page introuvable »
   aux personnes connectées à plusieurs comptes. */
const API = 'https://script.google.com/macros/s/AKfycbyuJJpsmKeE_i1jmEO1a7bdaiwYER7l69T3yZ7tqHxCGUzbIFYhdpDqzZyygiRgSSBx_Q/exec';

async function appeler(requete) {
  let rep;
  try {
    const r = await fetch(API, { method: 'POST', credentials: 'omit', body: JSON.stringify(requete) });
    rep = await r.json();
  } catch (e) {
    throw new Error('Pas de réponse de la trésorerie. Vérifie ta connexion et réessaie.');
  }
  if (!rep.ok) throw new Error(rep.erreur);
  return rep.data;
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
