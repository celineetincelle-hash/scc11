/* api.js - helper for WinPass frontend */
const API_BASE = '/api';
function saveToken(t) { localStorage.setItem('winpass_token', t); }
function getToken() { return localStorage.getItem('winpass_token'); }
function clearToken() { localStorage.removeItem('winpass_token'); }
async function apiFetch(path, method='GET', body=null, auth=true) {
  const headers = {'Content-Type':'application/json'};
  if (auth) {
    const token = getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;
  }
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API_BASE + path, opts);
  const j = await res.json().catch(()=>({success:false,message:'invalid json'}));
  if (res.status === 401) { clearToken(); if (!location.pathname.endsWith('connexion.html') && !location.pathname.endsWith('qr_login.html')) location.href='connexion.html'; }
  return j;
}
async function login(email, password) {
  const r = await apiFetch('/auth/login.php', 'POST', {email, password}, false);
  if (r.success && r.data && r.data.token) saveToken(r.data.token);
  return r;
}
async function qrLogin(code) {
  const r = await apiFetch('/auth/qr_login.php', 'POST', {code}, false);
  if (r.success && r.data && r.data.token) saveToken(r.data.token);
  return r;
}
async function getProfile() { return await apiFetch('/user/dashboard.php', 'GET', null, true); }
document.addEventListener('DOMContentLoaded', async function initNav(){
  try {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    const token = getToken();
    let role = null;
    if (token) {
      const prof = await getProfile();
      if (prof.success && prof.data && prof.data.user) role = prof.data.user.role;
    }
    nav.innerHTML = '<a href="index.html">Accueil</a> | <a href="partners.html">Partenaires</a> | <a href="map.html">Carte</a> | <a href="presentationpartenaire.html">Présentation</a> | ';
    if (!token) {
      nav.innerHTML += '<a href="connexion.html">Connexion</a> | <a href="Devenir partenaire.html">Devenir partenaire</a>';
    } else {
      if (role === 'partner') nav.innerHTML += '<a href="dashboard_partenaire.html">Mon espace partenaire</a> | <a href="offres_partenaire.html">Mes offres</a>';
      else if (role === 'admin') nav.innerHTML += '<a href="admin_dashboard.html">Admin</a> | ';
      else nav.innerHTML += '<a href="dashboard_user.html">Mon espace</a> | <a href="historique_user.html">Historique</a>';
      nav.innerHTML += ' | <a href="#" id="logout-link">Déconnexion</a>';
      const lo = document.getElementById('logout-link');
      if (lo) lo.addEventListener('click', (e)=>{ e.preventDefault(); clearToken(); location.href='connexion.html'; });
    }
  } catch(e){ console.error(e); }
});
