// src/utils/activation.js
// Sistema de activación offline · Pinolero Learning
// SHA-256 puro en JS — no depende de crypto.subtle ni de ninguna API del navegador.

// ─── SHA-256 PURO (RFC 6234 / FIPS 180-4) ────────────────────────────────────
// Implementación completamente sincrónica y sin dependencias externas.
function _sha256(message) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];

  function toUTF8(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c < 0xd800 || c >= 0xe000) {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      } else {
        c = 0x10000 + (((c & 0x3ff) << 10) | (str.charCodeAt(++i) & 0x3ff));
        bytes.push(
          0xf0 | (c >> 18),
          0x80 | ((c >> 12) & 0x3f),
          0x80 | ((c >> 6)  & 0x3f),
          0x80 | (c & 0x3f)
        );
      }
    }
    return bytes;
  }

  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const add  = (a, b) => (a + b) >>> 0;

  const bytes = toUTF8(message);
  const origLen = bytes.length;

  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const bitLen = origLen * 8;
  bytes.push(0, 0, 0, 0,
    (bitLen >>> 24) & 0xff,
    (bitLen >>> 16) & 0xff,
    (bitLen >>>  8) & 0xff,
     bitLen         & 0xff
  );

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;

  for (let i = 0; i < bytes.length; i += 64) {
    const w = new Array(64);

    for (let j = 0; j < 16; j++) {
      w[j] = (bytes[i + j * 4]     << 24)
            | (bytes[i + j * 4 + 1] << 16)
            | (bytes[i + j * 4 + 2] <<  8)
            |  bytes[i + j * 4 + 3];
    }
    for (let j = 16; j < 64; j++) {
      const s0 = rotr(w[j-15],  7) ^ rotr(w[j-15], 18) ^ (w[j-15] >>>  3);
      const s1 = rotr(w[j-2],  17) ^ rotr(w[j-2],  19) ^ (w[j-2]  >>> 10);
      w[j] = add(add(add(w[j-16], s0), w[j-7]), s1);
    }

    let a = h0, b = h1, c = h2, d = h3;
    let e = h4, f = h5, g = h6, h = h7;

    for (let j = 0; j < 64; j++) {
      const S1   = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch   = (e & f) ^ (~e & g);
      const tmp1 = add(add(add(add(h, S1), ch), K[j]), w[j]);
      const S0   = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj  = (a & b) ^ (a & c) ^ (b & c);
      const tmp2 = add(S0, maj);

      h = g; g = f; f = e; e = add(d, tmp1);
      d = c; c = b; b = a; a = add(tmp1, tmp2);
    }

    h0 = add(h0, a); h1 = add(h1, b); h2 = add(h2, c); h3 = add(h3, d);
    h4 = add(h4, e); h5 = add(h5, f); h6 = add(h6, g); h7 = add(h7, h);
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map(n => n.toString(16).padStart(8, '0'))
    .join('');
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── CLAVE MAESTRA (fragmentada en runtime) ──────────────────────────────────
function _s(a) { return a.map(n => String.fromCharCode(n - 1)).reverse().join(''); }
function _getMk() {
  return _s([108,109,36,80,74,68,51,49,51,55,37,68,67,78])
       + _s([96,56,121,56,110,91,52,114,89,56,119,88,113,66])
       + _s([119,50,107,97,96,119,50]);
}
function _getKs() {
  return _s([82,74,80,80,77,70,83,80,96])
       + _s([96,78,70,83,79,74,70,77,96])
       + _s([119,50]);
}
// ─────────────────────────────────────────────────────────────────────────────

const _KEY_DEVICE = '__pl_did__';
const _KEY_ACTV   = '__pl_act__';
const _CHARS      = 'ABCDEFGHJKMNPQRSTW23456789';

/**
 * Genera o recupera el ID de Solicitud persistente del dispositivo.
 * Formato: PL-XXXX-XX
 */
export function getOrCreateDeviceId() {
  try {
    let id = typeof localStorage !== 'undefined' ? localStorage.getItem(_KEY_DEVICE) : null;
    if (id && /^PL-[A-Z2-9]{4}-[A-Z2-9]{2}$/.test(id)) return id;
    const rnd = (n) => Array.from({ length: n }, () =>
      _CHARS[Math.floor(Math.random() * _CHARS.length)]).join('');
    id = `PL-${rnd(4)}-${rnd(2)}`;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(_KEY_DEVICE, id);
    }
    return id;
  } catch (e) {
    console.warn('Error accediendo a localStorage en getOrCreateDeviceId:', e);
    return 'PL-A2B3-4C';
  }
}

/**
 * Genera el Código de Activación de 8 dígitos para un ID de Solicitud dado.
 * Determinístico, sincrónico, sin dependencias externas.
 */
export function generateActivationCode(deviceId) {
  const safeId = (deviceId || '').trim().toUpperCase();
  const payload = `${_getMk()}::${safeId}::${_getKs()}`;
  const hash    = _sha256(payload);
  const digits  = hash.replace(/[^0-9]/g, '');
  if (digits.length >= 8) return digits.slice(0, 8);
  const extra   = hash.split('').map(c => c.charCodeAt(0) % 10).join('');
  return (digits + extra).slice(0, 8);
}

/** Devuelve true si la app ya fue activada en este dispositivo */
export function isActivated() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(_KEY_ACTV) === 'true';
  } catch {
    return false;
  }
}

/**
 * Verifica el código ingresado. Si coincide persiste la activación.
 */
export function tryActivate(deviceId, userCode) {
  try {
    const expected = generateActivationCode(deviceId);
    if ((userCode || '').trim() === expected) {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(_KEY_ACTV, 'true');
      }
      return true;
    }
  } catch (e) {
    console.warn('Error en tryActivate:', e);
  }
  return false;
}

/** Revoca la activación (uso interno/debug) */
export function revokeActivation() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(_KEY_ACTV);
    }
  } catch (e) {
    console.warn('Error en revokeActivation:', e);
  }
}
