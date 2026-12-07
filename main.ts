import { mkdirSync, readdirSync, readFileSync, writeFileSync, chmodSync } from 'node:fs';
import { join } from 'node:path';
const FC = 'URFDLB';
const BA = [
  { cp: [3, 0, 1, 2, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [4, 1, 2, 0, 7, 5, 6, 3], co: [2, 0, 0, 1, 1, 0, 0, 2], ep: [8, 1, 2, 3, 11, 5, 6, 7, 4, 9, 10, 0], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [1, 5, 2, 3, 0, 4, 6, 7], co: [1, 2, 0, 0, 2, 1, 0, 0], ep: [0, 9, 2, 3, 4, 8, 6, 7, 1, 5, 10, 11], eo: [0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0] },
  { cp: [0, 1, 2, 3, 5, 6, 7, 4], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [0, 1, 2, 3, 5, 6, 7, 4, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 2, 6, 3, 4, 1, 5, 7], co: [0, 1, 2, 0, 0, 2, 1, 0], ep: [0, 1, 10, 3, 4, 5, 9, 7, 8, 2, 6, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 1, 3, 7, 4, 5, 2, 6], co: [0, 0, 1, 2, 0, 0, 2, 1], ep: [0, 1, 2, 11, 4, 5, 6, 10, 8, 9, 3, 7], eo: [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1] },
];
const MV = [];
for (let f = 0; f < 6; f++) {
  let cur = { cp: [0, 1, 2, 3, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  for (let p = 0; p < 3; p++) {
    const b = BA[f];
    const cp = [], co = [], ep = [], eo = [];
    for (let i = 0; i < 8; i++) { cp[i] = cur.cp[b.cp[i]]; co[i] = (cur.co[b.cp[i]] + b.co[i]) % 3; }
    for (let i = 0; i < 12; i++) { ep[i] = cur.ep[b.ep[i]]; eo[i] = (cur.eo[b.ep[i]] + b.eo[i]) % 2; }
    cur = { cp, co, ep, eo };
    MV.push(cur);
  }
}
const FO = new Int32Array(18);
const AO = new Int32Array(18);
for (let m = 0; m < 18; m++) { FO[m] = (m / 3) | 0; AO[m] = [0, 1, 2, 0, 1, 2][FO[m]]; }
const MEP = MV.map((mv) => mv.ep);
function SC() {
  return { cp: [0, 1, 2, 3, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
}
function CL(c) {
  return { cp: c.cp.slice(), co: c.co.slice(), ep: c.ep.slice(), eo: c.eo.slice() };
}
function AM1(c, m) {
  const b = MV[m];
  const cp = new Array(8), co = new Array(8), ep = new Array(12), eo = new Array(12);
  for (let i = 0; i < 8; i++) { cp[i] = c.cp[b.cp[i]]; co[i] = (c.co[b.cp[i]] + b.co[i]) % 3; }
  for (let i = 0; i < 12; i++) { ep[i] = c.ep[b.ep[i]]; eo[i] = (c.eo[b.ep[i]] + b.eo[i]) % 2; }
  c.cp = cp; c.co = co; c.ep = ep; c.eo = eo;
  return c;
}
function AMS(c, ms) {
  for (const m of ms) AM1(c, m);
  return c;
}
function IS2(c) {
  for (let i = 0; i < 8; i++) if (c.cp[i] !== i || c.co[i] !== 0) return false;
  for (let i = 0; i < 12; i++) if (c.ep[i] !== i || c.eo[i] !== 0) return false;
  return true;
}
function IC(c) {
  const o = SC();
  for (let i = 0; i < 8; i++) { o.cp[c.cp[i]] = i; o.co[c.cp[i]] = (3 - c.co[i]) % 3; }
  for (let i = 0; i < 12; i++) { o.ep[c.ep[i]] = i; o.eo[c.ep[i]] = c.eo[i]; }
  return o;
}
const fc = (f, n) => 9 * FC.indexOf(f) + n - 1;
const CF = [
  [fc('U', 9), fc('R', 1), fc('F', 3)], [fc('U', 7), fc('F', 1), fc('L', 3)],
  [fc('U', 1), fc('L', 1), fc('B', 3)], [fc('U', 3), fc('B', 1), fc('R', 3)],
  [fc('D', 3), fc('F', 9), fc('R', 7)], [fc('D', 1), fc('L', 9), fc('F', 7)],
  [fc('D', 7), fc('B', 9), fc('L', 7)], [fc('D', 9), fc('R', 9), fc('B', 7)],
];
const EF = [
  [fc('U', 6), fc('R', 2)], [fc('U', 8), fc('F', 2)], [fc('U', 4), fc('L', 2)], [fc('U', 2), fc('B', 2)],
  [fc('D', 6), fc('R', 8)], [fc('D', 2), fc('F', 8)], [fc('D', 4), fc('L', 8)], [fc('D', 8), fc('B', 8)],
  [fc('F', 6), fc('R', 4)], [fc('F', 4), fc('L', 6)], [fc('B', 6), fc('L', 4)], [fc('B', 4), fc('R', 6)],
];
const CC = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'];
const EC = ['UR', 'UF', 'UL', 'UB', 'DR', 'DF', 'DL', 'DB', 'FR', 'FL', 'BL', 'BR'];
function FF(s) {
  const c = SC();
  for (let i = 0; i < 8; i++) {
    let ori = 0;
    while (ori < 3 && s[CF[i][ori]] !== 'U' && s[CF[i][ori]] !== 'D') ori++;
    const c1 = s[CF[i][(ori + 1) % 3]], c2 = s[CF[i][(ori + 2) % 3]];
    let j = -1;
    for (let k = 0; k < 8; k++) if (CC[k][0] === s[CF[i][ori]] && CC[k][1] === c1 && CC[k][2] === c2) j = k;
    c.cp[i] = j; c.co[i] = ori;
  }
  for (let i = 0; i < 12; i++) {
    const a = s[EF[i][0]], b = s[EF[i][1]];
    let j = -1, o = 0;
    for (let k = 0; k < 12; k++) if (EC[k][0] === a && EC[k][1] === b) { j = k; o = 0; }
    if (j < 0) for (let k = 0; k < 12; k++) if (EC[k][0] === b && EC[k][1] === a) { j = k; o = 1; }
    c.ep[i] = j; c.eo[i] = o;
  }
  return c;
}
function TF(c) {
  const out = new Array(54);
  for (let i = 0; i < 6; i++) out[9 * i + 4] = FC[i];
  for (let i = 0; i < 8; i++) for (let n = 0; n < 3; n++) out[CF[i][(n + c.co[i]) % 3]] = CC[c.cp[i]][n];
  for (let i = 0; i < 12; i++) for (let n = 0; n < 2; n++) out[EF[i][(n + c.eo[i]) % 2]] = EC[c.ep[i]][n];
  return out.join('');
}
function FG() {
  const pos = [], nor = [];
  for (let f = 0; f < 6; f++) {
    for (let n = 0; n < 9; n++) {
      const r = (n / 3) | 0, col = n % 3;
      let p, v;
      if (f === 0) { p = [col - 1, 1, r - 1]; v = [0, 1, 0]; }
      else if (f === 3) { p = [col - 1, -1, 1 - r]; v = [0, -1, 0]; }
      else if (f === 2) { p = [col - 1, 1 - r, 1]; v = [0, 0, 1]; }
      else if (f === 5) { p = [1 - col, 1 - r, -1]; v = [0, 0, -1]; }
      else if (f === 1) { p = [1, 1 - r, 1 - col]; v = [1, 0, 0]; }
      else { p = [-1, 1 - r, col - 1]; v = [-1, 0, 0]; }
      pos.push(p); nor.push(v);
    }
  }
  return { pos, nor };
}
const GM = FG();
const FI = new Map();
for (let i = 0; i < 54; i++) FI.set(GM.pos[i].join(',') + '|' + GM.nor[i].join(','), i);
const FN = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]];
function RT(rot) {
  const perm = new Array(54);
  for (let i = 0; i < 54; i++) {
    const p = rot(GM.pos[i]), v = rot(GM.nor[i]);
    perm[i] = FI.get(p.join(',') + '|' + v.join(','));
  }
  const faceMap = new Array(6);
  for (let f = 0; f < 6; f++) {
    const v = rot(FN[f]);
    for (let g = 0; g < 6; g++) if (FN[g][0] === v[0] && FN[g][1] === v[1] && FN[g][2] === v[2]) faceMap[g] = f;
  }
  return { perm, faceMap };
}
const ROT = [
  RT((v) => v.slice()),
  RT((v) => [v[0], -v[2], v[1]]),
  RT((v) => [-v[1], v[0], v[2]]),
];
function RC(c, r) {
  const s = TF(c);
  const out = new Array(54);
  for (let i = 0; i < 54; i++) out[r.perm[i]] = s[i];
  return FF(out.join(''));
}
function UM1(ms, r) {
  return ms.map((m) => r.faceMap[(m / 3) | 0] * 3 + (m % 3));
}
function TO1(c) { let t = 0; for (let i = 6; i >= 0; i--) t = t * 3 + c.co[i]; return t; }
function FO1(c) { let t = 0; for (let i = 10; i >= 0; i--) t = t * 2 + c.eo[i]; return t; }
const CH = [];
for (let n = 0; n < 13; n++) { CH[n] = [1]; for (let k = 1; k <= n; k++) CH[n][k] = (CH[n - 1][k - 1] || 0) + (CH[n - 1][k] || 0); }
function SO1(c) {
  let s = 0, k = 0;
  for (let i = 0; i < 12; i++) if (c.ep[i] >= 8) { s += CH[i][k + 1] || 0; k++; }
  return s;
}
const POP = new Uint8Array(4096);
for (let i = 1; i < 4096; i++) POP[i] = POP[i >> 1] + (i & 1);
function PRK(p) {
  let r = 0, used = 0;
  for (let i = 0; i < p.length; i++) {
    const smaller = POP[((1 << p[i]) - 1) & ~used];
    r = r * (p.length - i) + smaller;
    used |= 1 << p[i];
  }
  return r;
}
function PUN(r, n) {
  const avail = [];
  for (let i = 0; i < n; i++) avail.push(i);
  const p = [];
  for (let i = 0; i < n; i++) {
    let f = 1;
    for (let j = 2; j <= n - 1 - i; j++) f *= j;
    const k = (r / f) | 0;
    r -= k * f;
    p.push(avail.splice(k, 1)[0]);
  }
  return p;
}
function CPO(c) { return PRK(c.cp); }
function UDO(c) { return PRK(c.ep.slice(0, 8)); }
function SPO(c) { return PRK(c.ep.slice(8, 12).map((e) => e - 8)); }
function CT(t) {
  const c = SC();
  let sum = 0;
  for (let i = 0; i < 7; i++) { c.co[i] = t % 3; sum += c.co[i]; t = (t / 3) | 0; }
  c.co[7] = (3 - (sum % 3)) % 3;
  return c;
}
function CF1(t) {
  const c = SC();
  let sum = 0;
  for (let i = 0; i < 11; i++) { c.eo[i] = t % 2; sum += c.eo[i]; t = (t / 2) | 0; }
  c.eo[11] = sum % 2;
  return c;
}
function CS1(s) {
  const c = SC();
  const pos = [];
  let k = 4, x = s;
  for (let i = 11; i >= 0 && k > 0; i--) {
    const v = CH[i][k] || 0;
    if (x >= v) { pos.push(i); x -= v; k--; }
  }
  pos.reverse();
  const rest = [];
  for (let i = 0; i < 12; i++) if (!pos.includes(i)) rest.push(i);
  for (let i = 0; i < 4; i++) c.ep[pos[i]] = 8 + i;
  for (let i = 0; i < 8; i++) c.ep[rest[i]] = i;
  return c;
}
function MT(size, decode, encode) {
  const tab = new Uint16Array(size * 18);
  for (let x = 0; x < size; x++) {
    const base = decode(x);
    for (let m = 0; m < 18; m++) tab[x * 18 + m] = encode(AM1(CL(base), m));
  }
  return tab;
}
const TM = MT(2187, CT, TO1);
const FM = MT(2048, CF1, FO1);
const SM = MT(495, CS1, SO1);
const CM = MT(40320, (r) => { const c = SC(); c.cp = PUN(r, 8); return c; }, CPO);
const UM = MT(40320, (r) => { const c = SC(); c.ep = PUN(r, 8).concat([8, 9, 10, 11]); return c; }, UDO);
const PM = MT(24, (r) => { const c = SC(); c.ep = [0, 1, 2, 3, 4, 5, 6, 7].concat(PUN(r, 4).map((e) => e + 8)); return c; }, SPO);
function PT(sizeA, sizeB, moveA, moveB, goalA, goalB, moves) {
  const tab = new Uint8Array(sizeA * sizeB).fill(255);
  const qa = new Int32Array(sizeA * sizeB);
  const qb = new Int32Array(sizeA * sizeB);
  let head = 0, tail = 0;
  tab[goalA * sizeB + goalB] = 0;
  qa[tail] = goalA; qb[tail] = goalB; tail++;
  const nm = moves.length;
  while (head < tail) {
    const a = qa[head], b = qb[head];
    head++;
    const d = tab[a * sizeB + b] + 1;
    const a18 = a * 18, b18 = b * 18;
    for (let mi = 0; mi < nm; mi++) {
      const m = moves[mi];
      const na = moveA[a18 + m], nb = moveB[b18 + m];
      const idx = na * sizeB + nb;
      if (tab[idx] === 255) { tab[idx] = d; qa[tail] = na; qb[tail] = nb; tail++; }
    }
  }
  return tab;
}
const AM = [];
for (let m = 0; m < 18; m++) AM.push(m);
const P2M = [0, 1, 2, 9, 10, 11, 4, 7, 13, 16];
const P2F = P2M.map((m) => (m / 3) | 0);
const P2A = P2F.map((f) => [0, 1, 2, 0, 1, 2][f]);
const PTS = PT(495, 2187, SM, TM, 494, 0, AM);
const PFS = PT(495, 2048, SM, FM, 494, 0, AM);
const PCS = PT(40320, 24, CM, PM, 0, 0, P2M);
const PUS = PT(40320, 24, UM, PM, 0, 0, P2M);
function BD() {
  const tab = new Uint8Array(40320).fill(255);
  const q = new Int32Array(40320);
  let head = 0, tail = 0;
  tab[0] = 0;
  q[tail++] = 0;
  while (head < tail) {
    const a = q[head++];
    const d = tab[a] + 1;
    const a18 = a * 18;
    for (let m = 0; m < 18; m++) {
      const na = CM[a18 + m];
      if (tab[na] === 255) { tab[na] = d; q[tail++] = na; }
    }
  }
  return tab;
}
const PCD = BD();
let nodes = 0;
let nodeCap = 0;
let PROBE = false;
function SP() {
  nodes++;
  return nodes <= nodeCap;
}
const AX = [0, 1, 2, 0, 1, 2];
function MA(prevFace, face) {
  if (prevFace < 0) return true;
  if (face === prevFace) return false;
  if (AX[face] === AX[prevFace] && prevFace > face) return false;
  return true;
}
function L1(twist, flip, slice) {
  const a = PTS[slice * 2187 + twist];
  const b = PFS[slice * 2048 + flip];
  return a > b ? a : b;
}
function L2(cperm, udep, sperm) {
  const a = PCS[cperm * 24 + sperm];
  const b = PUS[udep * 24 + sperm];
  return a > b ? a : b;
}
const PM2 = [], PL = [];
for (let d = 0; d < 26; d++) { PM2.push(new Int32Array(10)); PL.push(new Int32Array(10)); }
function P2(cperm, udep, sperm, room) {
  let best = room + 1;
  let sol = null;
  const path = new Array(24);
  function dfs(c, u, s, depth, prevFace) {
    if (c === 0 && u === 0 && s === 0) {
      if (depth < best) { best = depth; sol = path.slice(0, depth); }
      return;
    }
    const cs = PCS[c * 24 + s];
    const us = PUS[u * 24 + s];
    if (depth + (cs > us ? cs : us) >= best) return;
    const ms = PM2[depth], lbs = PL[depth];
    let cnt = 0;
    for (let mi = 0; mi < 10; mi++) {
      const m = P2M[mi];
      const face = P2F[mi];
      if (face === prevFace) continue;
      if (prevFace >= 0 && P2A[mi] === AX[prevFace] && prevFace > face) continue;
      const ns = PM[s * 18 + m];
      const l1 = PCS[CM[c * 18 + m] * 24 + ns];
      const l2 = PUS[UM[u * 18 + m] * 24 + ns];
      const lb = l1 > l2 ? l1 : l2;
      let j = cnt++;
      while (j > 0 && lbs[j - 1] > lb) { lbs[j] = lbs[j - 1]; ms[j] = ms[j - 1]; j--; }
      lbs[j] = lb; ms[j] = m;
    }
    for (let j = 0; j < cnt; j++) {
      if (depth + 1 + lbs[j] >= best) continue;
      nodes++;
      if (nodes > nodeCap) return;
      const m = ms[j];
      path[depth] = m;
      dfs(CM[c * 18 + m], UM[u * 18 + m], PM[s * 18 + m], depth + 1, FO[m]);
      if (nodes > nodeCap) return;
    }
  }
  dfs(cperm, udep, sperm, 0, -1);
  return sol;
}
function SP2(cube, bound) {
  return P2(CPO(cube), UDO(cube), SPO(cube), bound);
}
function S1(cube, twist, flip, slice, maxD1, prevFace, path, depth, visit) {
  if (twist === 0 && flip === 0 && slice === 494) {
    if (depth !== maxD1) return false;
    const after = AMS(CL(cube), path.slice(0, depth));
    return visit(path.slice(0, depth), after);
  }
  if (depth >= maxD1) return false;
  if (L1(twist, flip, slice) > maxD1 - depth) return false;
  for (let m = 0; m < 18; m++) {
    const face = (m / 3) | 0;
    if (!MA(prevFace, face)) continue;
    if (!SP()) return true;
    path[depth] = m;
    if (S1(cube, TM[twist * 18 + m], FM[flip * 18 + m], SM[slice * 18 + m], maxD1, face, path, depth + 1, visit)) return true;
    if (nodes > nodeCap) return true;
  }
  return false;
}
function SF(cube) {
  const twist = TO1(cube), flip = FO1(cube), slice = SO1(cube);
  const lb = L1(twist, flip, slice);
  let answer = null;
  let tried = 0;
  for (let d1 = lb; d1 <= 12 && tried < 12; d1++) {
    const path = new Array(24);
    S1(cube, twist, flip, slice, d1, -1, path, 0, (p1, after) => {
      tried++;
      const room = answer ? answer.length - p1.length - 1 : 24;
      const p2 = SP2(after, room);
      if (p2) {
        const total = p1.concat(p2);
        if (!answer || total.length < answer.length) answer = total;
      }
      return tried >= 12 || nodes > nodeCap;
    });
    if (nodes > nodeCap) break;
  }
  return answer;
}
const TM2 = [], TL = [], TT = [], TO = [], TOL = [], TOT = [], TB = [];
for (let d = 0; d < 26; d++) {
  TM2.push(new Int32Array(18)); TL.push(new Int32Array(18)); TT.push(new Int32Array(18));
  TO.push(new Int32Array(18)); TOL.push(new Int32Array(18)); TOT.push(new Int32Array(18));
  TB.push(new Int32Array(16));
}
function PRR(arr, off, n, base) {
  let r = 0, used = 0;
  for (let i = 0; i < n; i++) {
    const v = arr[off + i] - base;
    r = r * (n - i) + POP[((1 << v) - 1) & ~used];
    used |= 1 << v;
  }
  return r;
}
const PD = [], PO = [];
function PMX() {
  if (PD.length === 0) {
    for (const pdb of EPD) { PD.push(pdb.dist); PO.push(pdb.oriStates); }
    for (const pdb of CPD) { PD.push(pdb.dist); PO.push(pdb.oriStates); }
  }
  let h = PD[0][RK[0] * PO[0] + OR[0]];
  let d = PD[1][RK[1] * PO[1] + OR[1]];
  if (d > h) h = d;
  d = PD[2][RK[2] * PO[2] + OR[2]];
  if (d > h) h = d;
  return h;
}
function IS(cube) {
  for (let i = 0; i < 12; i++) EP[0][i] = cube.ep[i];
  for (let i = 0; i < 12; i++) HEP[cube.ep[i]] = i;
  for (let i = 0; i < 8; i++) HCP[cube.cp[i]] = i;
  for (let i = 0; i < 2; i++) {
    const pdb = EPD[i];
    let ori = 0;
    for (let j = 0; j < pdb.tracked.length; j++) {
      const p = HEP[pdb.tracked[j]];
      HP[j] = p;
      if (cube.eo[p]) ori |= 1 << j;
    }
    RK[i] = PR(HP.slice(0, pdb.tracked.length), 12);
    OR[i] = ori;
  }
  for (let i = 0; i < 1; i++) {
    const pdb = CPD[i];
    let ori = 0, mult = 1;
    for (let j = 0; j < pdb.tracked.length; j++) {
      const p = HCP[pdb.tracked[j]];
      HP[j] = p;
      ori += cube.co[p] * mult;
      mult *= 3;
    }
    RK[2 + i] = PR(HP.slice(0, pdb.tracked.length), 8);
    OR[2 + i] = ori;
  }
}
function LS(cube, twist, flip, slice, cperm, d1, state, prevFace, path, depth) {
  if (twist === 0 && flip === 0 && slice === 494) {
    if (depth !== d1) return;
    const epNow = EP[depth];
    const cp2 = cperm, ud2 = PRR(epNow, 0, 8, 0), sp2 = PRR(epNow, 8, 4, 8);
    const room = state.best - 1 - depth;
    if (room < 0) return;
    const l2 = L2(cp2, ud2, sp2);
    if (l2 > room) {
      if (l2 === room + 1) state.P.cntL2++;
      return;
    }
    const key = (cp2 * 40320 + ud2) * 24 + sp2;
    if ((state.tried.get(key) ?? -1) >= room) return;
    const p2 = P2(cp2, ud2, sp2, PROBE ? room + 2 : room);
    if (nodes <= nodeCap) {
      state.tried.set(key, room);
      state.P.g1done++;
      if (PROBE && p2) {
        const totA = depth + p2.length;
        if (totA === state.best) state.P.cntNear++;
        else if (totA === state.best + 1) state.P.cntP1++;
      }
    }
    if (p2 && depth + p2.length < state.best) {
      state.best = depth + p2.length;
      state.sol = path.slice(0, depth).concat(p2);
      if (state.stopImp) state.stop = true;
    }
    return;
  }
  if (depth >= d1) return;
  const ts = PTS[slice * 2187 + twist];
  const fs = PFS[slice * 2048 + flip];
  const lbA = ts > fs ? ts : fs;
  if (depth + lbA > d1) return;
  let h = lbA;
  const hc = PCD[cperm];
  if (hc > h) h = hc;
  const hp0 = PD[0][RK[0] * PO[0] + OR[0]];
  if (hp0 > h) h = hp0;
  const hp1 = PD[1][RK[1] * PO[1] + OR[1]];
  if (hp1 > h) h = hp1;
  const hp3 = PD[2][RK[2] * PO[2] + OR[2]];
  if (hp3 > h) h = hp3;
  if (depth + h >= state.best) return;
  const ms = TM2[depth], lbs = TL[depth], tbs = TT[depth];
  const bkt = TB[depth];
  for (let b = 0; b < 16; b++) bkt[b] = 0;
  let cnt = 0;
  const t18 = twist * 18, f18 = flip * 18, s18 = slice * 18, c18 = cperm * 18;
  for (let m = 0; m < 18; m++) {
    const face = FO[m];
    if (face === prevFace) continue;
    if (prevFace >= 0 && AO[m] === AX[prevFace] && prevFace > face) continue;
    const cs = SM[s18 + m];
    const lb = PTS[cs * 2187 + TM[t18 + m]];
    let tb = lb;
    const lbc = PCD[CM[c18 + m]];
    if (lbc > tb) tb = lbc;
    ms[cnt] = m; lbs[cnt] = lb; tbs[cnt] = tb;
    bkt[tb]++;
    cnt++;
  }
  let acc = 0;
  for (let b = 0; b < 16; b++) { const c = bkt[b]; bkt[b] = acc; acc += c; }
  const oms = TO[depth], olb = TOL[depth], otb = TOT[depth];
  for (let j = 0; j < cnt; j++) {
    const p = bkt[tbs[j]]++;
    oms[p] = ms[j]; olb[p] = lbs[j]; otb[p] = tbs[j];
  }
  for (let j = 0; j < cnt; j++) {
    if (depth + 1 + olb[j] > d1) continue;
    if (depth + 1 + otb[j] >= state.best) continue;
    nodes++;
    if (nodes > nodeCap || state.stop) return;
    const m = oms[j];
    const epCur = EP[depth], epNext = EP[depth + 1], mvEp = MEP[m];
    for (let i = 0; i < 12; i++) epNext[i] = epCur[mvEp[i]];
    SR[depth][0] = RK[0]; SO[depth][0] = OR[0];
    SR[depth][1] = RK[1]; SO[depth][1] = OR[1];
    SR[depth][2] = RK[2]; SO[depth][2] = OR[2];
    {
      const r18 = RK[0] * 18 + m;
      OR[0] ^= E0F[r18];
      RK[0] = E0R[r18];
    }
    {
      const r18 = RK[1] * 18 + m;
      OR[1] ^= E1F[r18];
      RK[1] = E1R[r18];
    }
    {
      const r18 = RK[2] * 18 + m;
      OR[2] = C0T[OR[2] * C0O + C0A[r18]];
      RK[2] = C0R[r18];
    }
    path[depth] = m;
    LS(cube, TM[t18 + m], FM[f18 + m], SM[s18 + m], CM[c18 + m], d1, state, FO[m], path, depth + 1);
    RK[0] = SR[depth][0]; OR[0] = SO[depth][0];
    RK[1] = SR[depth][1]; OR[1] = SO[depth][1];
    RK[2] = SR[depth][2]; OR[2] = SO[depth][2];
    if (nodes > nodeCap || state.stop) return;
  }
}
function SS(cube, bestLen, maxD1, P, stopD1, stopImp) {
  IS(cube);
  if (PD.length === 0) PMX();
  const state = { best: bestLen, sol: null, tried: P.tried, P, stopImp: !!stopImp, stop: false };
  const twist = TO1(cube), flip = FO1(cube), slice = SO1(cube), cperm = CPO(cube);
  const lb = L1(twist, flip, slice);
  let lvlBase = nodes;
  for (let d1 = lb; d1 <= maxD1 && d1 < state.best; d1++) {
    if (P.done.has(d1)) continue;
    LS(cube, twist, flip, slice, cperm, d1, state, -1, new Array(24), 0);
    if (nodes > nodeCap || state.stop) break;
    P.done.add(d1);
    P.scorePrev = NSCORE(P);
    P.cntNear = 0; P.cntP1 = 0; P.lvlNodes = 0;
    lvlBase = nodes;
    if (stopD1 !== undefined && d1 >= stopD1) break;
  }
  P.lvlNodes += nodes - lvlBase;
  P.finished = true;
  for (let d1 = lb; d1 <= maxD1; d1++) if (!P.done.has(d1)) { P.finished = false; break; }
  return state.sol;
}
function SY(ms) {
  let changed = true;
  while (changed) {
    changed = false;
    const out = [];
    for (const m of ms) {
      const face = (m / 3) | 0, pow = m % 3;
      if (out.length && ((out[out.length - 1] / 3) | 0) === face) {
        const p2 = (out[out.length - 1] % 3) + pow + 2;
        out.pop();
        if (p2 % 4 !== 0) out.push(face * 3 + ((p2 % 4) - 1));
        changed = true;
      } else out.push(m);
    }
    ms = out;
    for (let i = 0; i + 1 < ms.length; i++) {
      const a = (ms[i] / 3) | 0, b = (ms[i + 1] / 3) | 0;
      if (AX[a] === AX[b] && a !== b) {
        const t = ms[i]; ms[i] = ms[i + 1]; ms[i + 1] = t;
        changed = true;
      }
    }
    if (changed) {
      const out2 = [];
      for (const m of ms) {
        const face = (m / 3) | 0, pow = m % 3;
        if (out2.length && ((out2[out2.length - 1] / 3) | 0) === face) {
          const p2 = (out2[out2.length - 1] % 3) + pow + 2;
          out2.pop();
          if (p2 % 4 !== 0) out2.push(face * 3 + ((p2 % 4) - 1));
        } else out2.push(m);
      }
      if (out2.length < ms.length) ms = out2;
      else if (out2.length === ms.length) { ms = out2; changed = false; }
    }
  }
  return ms;
}
const PC = [];
for (let n = 0; n <= 12; n++) { PC[n] = [1]; for (let k = 1; k <= n; k++) PC[n][k] = PC[n][k - 1] * (n - k + 1); }
function PR(pos, n) {
  let r = 0;
  for (let i = 0; i < pos.length; i++) {
    let c = pos[i];
    for (let j = 0; j < i; j++) if (pos[j] < pos[i]) c--;
    r += c * PC[n - 1 - i][pos.length - 1 - i];
  }
  return r;
}
const PUUSED = new Uint8Array(12);
function PU(r, n, k, out) {
  for (let i = 0; i < k; i++) {
    const block = PC[n - 1 - i][k - 1 - i];
    let c = (r / block) | 0;
    r -= c * block;
    let v = -1;
    while (c >= 0) { v++; if (!PUUSED[v]) c--; }
    out[i] = v;
    PUUSED[v] = 1;
  }
  for (let i = 0; i < k; i++) PUUSED[out[i]] = 0;
  return out;
}
function PR2(pos, n) {
  let r = 0, used = 0;
  const k = pos.length;
  for (let i = 0; i < k; i++) {
    const v = pos[i];
    r += POP[((1 << v) - 1) & ~used] * PC[n - 1 - i][k - 1 - i];
    used |= 1 << v;
  }
  return r;
}
const EPM = [], CPM = [];
for (let m = 0; m < 18; m++) {
  const em = new Array(12), cm = new Array(8);
  for (let to = 0; to < 12; to++) em[MV[m].ep[to]] = to;
  for (let to = 0; to < 8; to++) cm[MV[m].cp[to]] = to;
  EPM.push(em);
  CPM.push(cm);
}
function BE(tracked) {
  const k = tracked.length, n = 12, oriStates = 1 << k;
  const ranks = PC[n][k];
  const rankMove = new Int32Array(ranks * 18);
  const flipMask = new Uint8Array(ranks * 18);
  const pos = new Array(k), npos = new Array(k);
  for (let r = 0; r < ranks; r++) {
    PU(r, n, k, pos);
    for (let m = 0; m < 18; m++) {
      let mask = 0;
      for (let i = 0; i < k; i++) {
        npos[i] = EPM[m][pos[i]];
        if (MV[m].eo[npos[i]]) mask |= 1 << i;
      }
      rankMove[r * 18 + m] = PR2(npos, n);
      flipMask[r * 18 + m] = mask;
    }
  }
  const size = ranks * oriStates;
  const dist = new Uint8Array(size).fill(255);
  const q = new Int32Array(size);
  let head = 0, tail = 0;
  const startRank = PR2(tracked.slice(), n);
  dist[startRank << k] = 0;
  q[tail++] = startRank << k;
  const rm = rankMove, fm = flipMask, mask = oriStates - 1;
  while (head < tail) {
    const code = q[head++];
    const rank = code >> k, ori = code & mask;
    const d = dist[code] + 1;
    const b = rank * 18;
    for (let m = 0; m < 18; m++) {
      const nidx = (rm[b + m] << k) | (ori ^ fm[b + m]);
      if (dist[nidx] === 255) { dist[nidx] = d; q[tail++] = nidx; }
    }
  }
  return { tracked, dist, oriStates, rankMove, flipMask };
}
function BC(tracked) {
  const k = tracked.length, n = 8;
  let oriStates = 1;
  for (let i = 0; i < k; i++) oriStates *= 3;
  const ranks = PC[n][k];
  const rankMove = new Int32Array(ranks * 18);
  const addCode = new Int32Array(ranks * 18);
  const pos = new Array(k), npos = new Array(k);
  for (let r = 0; r < ranks; r++) {
    PU(r, n, k, pos);
    for (let m = 0; m < 18; m++) {
      let add = 0, mult = 1;
      for (let i = 0; i < k; i++) {
        npos[i] = CPM[m][pos[i]];
        add += MV[m].co[npos[i]] * mult;
        mult *= 3;
      }
      rankMove[r * 18 + m] = PR2(npos, n);
      addCode[r * 18 + m] = add;
    }
  }
  const addTable = new Int32Array(oriStates * oriStates);
  for (let a = 0; a < oriStates; a++) {
    for (let b = 0; b < oriStates; b++) {
      let x = a, y = b, out = 0, mult = 1;
      for (let i = 0; i < k; i++) { out += ((x % 3) + (y % 3)) % 3 * mult; mult *= 3; x = (x / 3) | 0; y = (y / 3) | 0; }
      addTable[a * oriStates + b] = out;
    }
  }
  const size = ranks * oriStates;
  const dist = new Uint8Array(size).fill(255);
  const q = new Int32Array(size);
  let head = 0, tail = 0;
  const startRank = PR2(tracked.slice(), n);
  dist[startRank * oriStates] = 0;
  q[tail++] = startRank * oriStates;
  const rm = rankMove, ac = addCode, at = addTable;
  while (head < tail) {
    const code = q[head++];
    const rank = (code / oriStates) | 0, ori = code - rank * oriStates;
    const d = dist[code] + 1;
    const b = rank * 18, oBase = ori * oriStates;
    for (let m = 0; m < 18; m++) {
      const nidx = rm[b + m] * oriStates + at[oBase + ac[b + m]];
      if (dist[nidx] === 255) { dist[nidx] = d; q[tail++] = nidx; }
    }
  }
  return { tracked, dist, oriStates, rankMove, addCode, addTable };
}
const EPD = [BE([0, 1, 2, 3, 4]), BE([5, 6, 7, 8, 9])];
const CPD = [BC([0, 1, 2, 3, 4])];
const E0R = EPD[0].rankMove, E0F = EPD[0].flipMask;
const E1R = EPD[1].rankMove, E1F = EPD[1].flipMask;
const C0R = CPD[0].rankMove, C0A = CPD[0].addCode, C0T = CPD[0].addTable, C0O = CPD[0].oriStates;
const HEP = new Array(12), HCP = new Array(8), HP = new Array(6);
function HE(c) {
  let h = 0;
  for (let i = 0; i < 12; i++) HEP[c.ep[i]] = i;
  for (let i = 0; i < 8; i++) HCP[c.cp[i]] = i;
  for (const pdb of EPD) {
    let ori = 0;
    for (let i = 0; i < pdb.tracked.length; i++) {
      const p = HEP[pdb.tracked[i]];
      HP[i] = p;
      if (c.eo[p]) ori |= 1 << i;
    }
    const d = pdb.dist[PR(HP.slice(0, pdb.tracked.length), 12) * pdb.oriStates + ori];
    if (d > h) h = d;
  }
  for (const pdb of CPD) {
    let ori = 0, mult = 1;
    for (let i = 0; i < pdb.tracked.length; i++) {
      const p = HCP[pdb.tracked[i]];
      HP[i] = p;
      ori += c.co[p] * mult;
      mult *= 3;
    }
    const d = pdb.dist[PR(HP.slice(0, pdb.tracked.length), 8) * pdb.oriStates + ori];
    if (d > h) h = d;
  }
  return h;
}
const EP = [];
for (let d = 0; d < 26; d++) EP.push(new Array(12));
const RK = new Int32Array(5), OR = new Int32Array(5);
const SR = [], SO = [];
for (let d = 0; d < 26; d++) { SR.push(new Int32Array(5)); SO.push(new Int32Array(5)); }
const GB = 56500000;
function VF(cube, ms) {
  if (!ms) return false;
  return IS2(AMS(CL(cube), ms));
}
function LB(cube) {
  let h = HE(cube);
  const b = L1(TO1(cube), FO1(cube), SO1(cube));
  if (b > h) h = b;
  const c = PCD[CPO(cube)];
  if (c > h) h = c;
  return h;
}
function MN(m) {
  return FC[(m / 3) | 0] + ['', '2', "'"][m % 3];
}
const ID = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OD = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(ID).sort();
const cubes = ids.map((id) => FF(readFileSync(join(ID, id, 'cube.txt'), 'utf8').trim()));
const answers = [];
for (const cube of cubes) {
  nodeCap = nodes + 1000000;
  let sol = SF(cube);
  if (!VF(cube, sol)) {
    nodeCap = nodes + 6000000;
    sol = SF(cube);
  }
  answers.push(sol ? SY(sol) : []);
}
function GD(i, fn) {
  try {
    const r = fn();
    if (r && r.length <= answers[i].length && VF(cubes[i], r)) answers[i] = r;
  } catch (e) {
  }
}
function IO(cube, best, RT, inv, maxD1, endCap, P, stopD1, stopImp) {
  nodeCap = endCap;
  if (nodes > nodeCap) return best;
  const target = inv ? IC(cube) : cube;
  const rotated = RC(target, RT);
  const sol = SS(rotated, best.length, maxD1, P, stopD1, stopImp);
  if (sol) {
    let mapped = UM1(sol, RT);
    if (inv) mapped = mapped.slice().reverse().map((m) => ((m / 3) | 0) * 3 + (2 - (m % 3)));
    mapped = SY(mapped);
    if (mapped.length < best.length && VF(cube, mapped)) return mapped;
  }
  return best;
}
const ORIS = [
  { rt: 0, inv: true, d1: 15 }, { rt: 0, inv: false, d1: 16 },
  { rt: 1, inv: true, d1: 15 }, { rt: 1, inv: false, d1: 16 },
  { rt: 2, inv: true, d1: 15 }, { rt: 2, inv: false, d1: 16 },
];
function GO(i) {
  return answers[i].length - LB(cubes[i]);
}
const PST = cubes.map(() => ORIS.map(() => ({ tried: new Map(), done: new Set(), finished: false, cntL2: 0, g1done: 0, cntNear: 0, cntP1: 0, lvlNodes: 0, scorePrev: 0, spent: 0, deepSpent: 0 })));
function NSCORE(P) {
  return (2 * P.cntNear + P.cntP1) / Math.max(1, P.lvlNodes / 1000000);
}
function DENS(P) {
  return (P.cntL2 + 2 * P.g1done) / Math.max(1, P.spent / 1000000);
}
function RUN(i, oi, chunk, stopD1, stopImp) {
  const ori = ORIS[oi];
  const cap = Math.min(GB, nodes + chunk);
  const n0 = nodes;
  const len0 = answers[i].length;
  GD(i, () => IO(cubes[i], answers[i], ROT[ori.rt], ori.inv, ori.d1, cap, PST[i][oi], stopD1, stopImp));
  PST[i][oi].spent += nodes - n0;
  if (answers[i].length < len0) {
    for (const P of PST[i]) { P.cntNear = 0; P.cntP1 = 0; P.cntL2 = 0; P.g1done = 0; P.deepSpent = 0; }
  }
}
function ORDER(minLen) {
  return cubes.map((_, i) => i).filter((i) => answers[i].length >= minLen)
    .sort((a, b) => (GO(b) - GO(a)) || (answers[a].length - answers[b].length));
}
for (let i = 0; i < cubes.length; i++) RUN(i, 0, 2000000);
for (let i = 0; i < cubes.length; i++) if (answers[i].length >= 20) RUN(i, 1, 1250000);
for (const i of ORDER(0)) if (answers[i].length < 20) RUN(i, 1, 700000);
for (const passOi of [1, 0]) {
  for (const tierChunk of [1750000, 5000000]) {
    const cand = [];
    for (let i = 0; i < cubes.length; i++) {
      if (answers[i].length < 18) continue;
      const P = PST[i][passOi];
      if (P.done.has(12)) continue;
      if (tierChunk === 1750000 && P.cntL2 === 0 && P.g1done === 0 && P.cntNear === 0 && P.cntP1 === 0) continue;
      if (tierChunk === 5000000 && P.g1done < 50) continue;
      const d = tierChunk === 5000000 ? P.g1done / Math.max(1, P.lvlNodes / 1000000) + 5 * GO(i) : DENS(P) + 200 * NSCORE(P) + 100 * GO(i);
      cand.push({ i, oi: passOi, d, gap: GO(i) });
    }
    cand.sort((a, b) => (b.d - a.d) || (b.gap - a.gap));
    for (const c of cand) {
      if (nodes >= GB) break;
      const P = PST[c.i][c.oi];
      const n0 = nodes;
      RUN(c.i, c.oi, tierChunk, 12, true);
      P.deepSpent += nodes - n0;
    }
    if (nodes >= GB) break;
  }
  if (nodes >= GB) break;
}
while (nodes < GB) {
  let bi = -1, boi = -1, bD = -1, bGap = -1, bSpent = 1e18;
  for (let i = 0; i < cubes.length; i++) {
    if (answers[i].length < 18) continue;
    for (let oi = 0; oi < ORIS.length; oi++) {
      const P = PST[i][oi];
      if (P.finished || P.deepSpent >= 12000000) continue;
      const d = Math.max(NSCORE(P), P.scorePrev) + 0.1 * DENS(P);
      const gap = GO(i);
      if (d > bD || (d === bD && (gap > bGap || (gap === bGap && P.spent < bSpent)))) {
        bi = i; boi = oi; bD = d; bGap = gap; bSpent = P.spent;
      }
    }
  }
  if (bi < 0) break;
  const n0 = nodes;
  RUN(bi, boi, 2000000, 13);
  PST[bi][boi].deepSpent += nodes - n0;
}
for (let i = 0; i < ids.length; i++) {
  const dir = join(OD, ids[i]);
  mkdirSync(dir, { recursive: true });
  chmodSync(dir, 0o755);
  const file = join(dir, 'solution.txt');
  writeFileSync(file, answers[i].map(MN).join(' ') + '\n');
  chmodSync(file, 0o644);
}