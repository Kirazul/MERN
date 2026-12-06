// Test de bout en bout de l'API (le serveur doit tourner : npm run dev)
// Usage : node tests/smoke.js [http://localhost:3000]
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const BASE = process.argv[2] || 'http://localhost:3000';
let ok = 0, ko = 0;

async function call(method, path, body, token) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { /* corps vide ou texte */ }
  return { status: res.status, data };
}

function check(label, condition) {
  console.log(`${condition ? 'OK  ' : 'FAIL'}  ${label}`);
  condition ? ok++ : ko++;
}

(async () => {
  const stamp = Date.now();
  const alice = { name: 'Alice', email: `alice${stamp}@test.tn`, password: 'secret123' };
  const bob = { name: 'Bob', email: `bob${stamp}@test.tn`, password: 'secret123' };

  let r = await call('POST', '/api/auth/register', alice);
  check('register -> 201', r.status === 201);
  r = await call('POST', '/api/auth/register', alice);
  check('register meme email -> 409', r.status === 409);
  r = await call('POST', '/api/auth/login', { email: alice.email, password: 'mauvais' });
  check('login mauvais mot de passe -> 401', r.status === 401);
  r = await call('POST', '/api/auth/login', alice);
  check('login -> 200 + token', r.status === 200 && !!r.data.token);
  const tokenA = r.data.token;

  r = await call('POST', '/api/users/register', bob);
  check('users/register -> 201 + token', r.status === 201 && !!r.data.token);
  const tokenB = r.data.token;

  r = await call('POST', '/api/articles', { title: 'T', content: 'C' });
  check('creer article sans token -> 401', r.status === 401);
  r = await call('POST', '/api/articles', { title: 'Article Alice', content: 'Contenu' }, tokenA);
  check('creer article -> 201 + auteur populate', r.status === 201 && r.data.author?.email === alice.email);
  const id = r.data._id;

  r = await call('GET', '/api/articles');
  check('liste publique -> 200', r.status === 200 && Array.isArray(r.data));
  r = await call('GET', `/api/articles/${id}`);
  check('detail -> 200', r.status === 200 && r.data.title === 'Article Alice');
  r = await call('GET', '/api/articles/123');
  check('id mal forme -> 400 (CastError)', r.status === 400);
  r = await call('GET', '/api/articles/my-articles', null, tokenA);
  check('my-articles -> 1 article', r.status === 200 && r.data.length === 1);

  r = await call('PUT', `/api/articles/${id}`, { title: 'Pirate' }, tokenB);
  check('modif par un autre utilisateur -> 403', r.status === 403);
  r = await call('PUT', `/api/articles/${id}`, { title: 'Titre modifie' }, tokenA);
  check('modif par l auteur -> 200', r.status === 200 && r.data.title === 'Titre modifie');

  r = await call('GET', '/api/users/profile', null, tokenA);
  check('profil sans mot de passe', r.status === 200 && r.data.password === undefined);
  r = await call('GET', '/api/users', null, tokenA);
  check('liste users par non-admin -> 403', r.status === 403);
  r = await call('PUT', '/api/users/update-password', { oldPassword: 'secret123', newPassword: 'nouveau456' }, tokenA);
  check('update-password -> 200', r.status === 200);

  r = await call('DELETE', `/api/articles/${id}`, null, tokenB);
  check('suppression par un autre -> 403', r.status === 403);
  // --- S3 exercice 1 : validation de bio / phone par le schema ---
  r = await call('POST', '/api/users/register', { name: 'Tel', email: `tel${stamp}@test.tn`, password: 'secret123', phone: '123' });
  check('phone invalide (pas 8 chiffres) -> 400', r.status === 400);
  r = await call('POST', '/api/users/register', { name: 'Bio', email: `bio${stamp}@test.tn`, password: 'secret123', bio: 'x'.repeat(201) });
  check('bio > 200 caracteres -> 400', r.status === 400);
  r = await call('POST', '/api/users/register', { name: 'Ok', email: `ok${stamp}@test.tn`, password: 'secret123', phone: '22123456', bio: 'Etudiant MERN' });
  check('phone 8 chiffres + bio -> 201', r.status === 201);
  r = await call('POST', '/api/auth/register', { name: 'X', email: 'pas-un-email', password: 'secret123' });
  check('email invalide (validators.js) -> 400', r.status === 400);

  // --- S3 exercice 2 : getUserById + CastError ---
  const me = await call('GET', '/api/users/profile', null, tokenA);
  const aliceId = me.data._id;
  r = await call('GET', `/api/users/${aliceId}`, null, tokenB);
  check('GET /api/users/:id -> 200 sans mot de passe', r.status === 200 && r.data.email === alice.email && r.data.password === undefined);
  r = await call('GET', '/api/users/123', null, tokenB);
  check('GET /api/users/:id mal forme -> 400 (CastError)', r.status === 400);
  r = await call('GET', '/api/users/507f1f77bcf86cd799439011', null, tokenB);
  check('GET /api/users/:id inexistant -> 404', r.status === 404);

  // --- S3 exercice 1 : suppression avec integrite referentielle (admin) ---
  r = await call('DELETE', `/api/users/${aliceId}`, null, tokenB);
  check('DELETE user par non-admin -> 403', r.status === 403);
  r = await call('POST', '/api/users/register', { name: 'Court', email: `court${stamp}@test.tn`, password: '123' });
  check('mot de passe < 6 caracteres -> 400', r.status === 400);
  r = await call('POST', '/api/auth/register', { name: 'Maj', email: alice.email.toUpperCase(), password: 'secret123' });
  check('email deja pris (majuscules) -> 409', r.status === 409);
  await mongoose.connect(process.env.MONGODB_URI);
  await mongoose.connection.collection('users').updateOne({ email: bob.email }, { $set: { role: 'admin' } });
  await mongoose.disconnect();
  r = await call('DELETE', `/api/users/${aliceId}`, null, tokenB);
  check('DELETE user ayant des articles -> 400', r.status === 400);
  r = await call('PUT', `/api/users/${aliceId}/role`, {}, tokenB);
  check('role manquant -> 400', r.status === 400);
  r = await call('PUT', '/api/users/123/role', { role: 'admin' }, tokenB);
  check('role sur id mal forme -> 400', r.status === 400);

  r = await call('DELETE', `/api/articles/${id}`, null, tokenA);
  check('suppression par l auteur -> 200', r.status === 200);
  r = await call('GET', `/api/articles/${id}`);
  check('article supprime -> 404', r.status === 404);
  r = await call('DELETE', `/api/users/${aliceId}`, null, tokenB);
  check('DELETE user sans articles (admin) -> 200', r.status === 200);
  r = await call('GET', `/api/users/${aliceId}`, null, tokenB);
  check('utilisateur supprime -> 404', r.status === 404);

  console.log(`\n${ok} reussis, ${ko} echoues`);
  process.exit(ko ? 1 : 0);
})().catch((e) => { console.error('Serveur injoignable ?', e.message); process.exit(1); });
