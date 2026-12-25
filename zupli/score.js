// Regole che l'app calcola sul telefono del giocatore: tratto del disegno e colore della foto.
'use strict';

/** Come ShapeAccuracyScorer.finalizeStroke + encodeStroke; '-' se il tratto non si chiude. */
function encodeStroke(points) {
    if (points.length < 4) return '-';
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const extent = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const first = points[0], last = points[points.length - 1];
    const gap = Math.hypot(first[0] - last[0], first[1] - last[1]);
    if (extent < 0.02 || gap > extent * 0.22) return '-';
    let line = gap > 0.001 ? points.concat([first]) : points;
    if (line.length > 48) line = resample(line, 48);
    const q = v => Math.round(Math.min(1, Math.max(0, v)) * 1000);
    return line.map(p => `${q(p[0])}.${q(p[1])}`).join('_');
}

/** [count] punti a distanza uguale lungo il tratto. */
function resample(points, count) {
    const at = [0];
    for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    const total = at[at.length - 1];
    let j = 1;
    return Array.from({ length: count }, (_, i) => {
        const want = total * i / (count - 1);
        while (j < points.length - 1 && at[j] < want) j++;
        const span = at[j] - at[j - 1];
        const t = span > 0 ? (want - at[j - 1]) / span : 0;
        return [points[j - 1][0] + (points[j][0] - points[j - 1][0]) * t, points[j - 1][1] + (points[j][1] - points[j - 1][1]) * t];
    });
}

const HUNT = {
    RED: 0xE53935, BLUE: 0x1E88E5, GREEN: 0x43A047, YELLOW: 0xFDD835, ORANGE: 0xFB8C00,
    PURPLE: 0x8E24AA, PINK: 0xEC407A, WHITE: 0xF2F2F2, BLACK: 0x1A1A1A, GRAY: 0x808080,
};
const NEUTRAL = ['WHITE', 'BLACK', 'GRAY'];

function okLab(r, g, b) {
    const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    const R = lin(r), G = lin(g), B = lin(b);
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const labOf = name => okLab(HUNT[name] >> 16, (HUNT[name] >> 8) & 255, HUNT[name] & 255);
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Porta di ColorMatchScorer.evaluate su pixel RGBA già ridotti (al massimo 128 px di lato). */
function colorMatch(rgba, width, height, target) {
    const neutral = NEUTRAL.includes(target), targetLab = labOf(target);
    const halfW = Math.max(width - 1, 1) / 2, halfH = Math.max(height - 1, 1) / 2;
    const maxRadius = Math.max(Math.hypot(halfW, halfH), 1e-6);
    const votes = {};
    let frame = 0, reliable = 0, compatible = 0, compatibleSim = 0, allSim = 0, allWeight = 0;
    const chromatic = Object.keys(HUNT).filter(n => !NEUTRAL.includes(n)).map(n => [n, labOf(n)]);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (rgba[i + 3] < 200) continue;
        const d = Math.min(1, Math.hypot(x - halfW, y - halfH) / maxRadius);
        const weight = 0.3 + 0.7 * (1 - d * d);
        frame += weight;
        const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
        const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255;
        const sat = max < 1e-9 ? 0 : (max - min) / max;
        const lab = okLab(r, g, b);
        const bucket = sat <= 0.22 ? (lab[0] <= 0.32 ? 'BLACK' : lab[0] >= 0.8 ? 'WHITE' : 'GRAY')
            : chromatic.reduce((best, c) => distance(lab, c[1]) < distance(lab, best[1]) ? c : best)[0];
        votes[bucket] = (votes[bucket] || 0) + weight;
        if (!neutral && (max < 0.08 || (max > 0.98 && sat < 0.08) || sat < 0.2)) continue;
        reliable++;
        allWeight += weight;
        let sim;
        if (neutral) {
            const penalty = sat <= 0.22 ? 1 : Math.min(1, Math.max(0, 1 - ((sat - 0.22) / 0.78) * 1.4));
            const off = target === 'BLACK' ? Math.max(0, lab[0] - 0.32) : target === 'WHITE' ? Math.max(0, 0.8 - lab[0]) : Math.abs(lab[0] - targetLab[0]);
            sim = Math.exp(-Math.pow(off / 0.2, 2)) * penalty;
        } else {
            sim = Math.exp(-Math.pow(distance(lab, targetLab) / 0.22, 2));
        }
        allSim += sim * weight;
        if (sim >= 0.55) { compatible += weight; compatibleSim += sim * weight; }
    }
    const detected = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0] || null;
    if (frame <= 0 || reliable / (width * height) < 0.05) return { score: 0, similarity: 0, coverage: 0, detected, valid: false };
    const coverage = Math.min(1, compatible / frame);
    const similarity = compatible > 0 ? compatibleSim / compatible : allWeight > 0 ? allSim / allWeight : 0;
    const t = Math.min(1, coverage / 0.2);
    const factor = coverage <= 0 ? 0 : Math.pow(t * t * (3 - 2 * t), 0.75);
    return { score: Math.min(100, 100 * similarity * factor), similarity, coverage, detected, valid: true };
}

/** Il testo di PhotoSubmission.encode. */
function encodePhoto(match, thumbBase64) {
    return [Math.round(match.score * 10), Math.round(match.similarity * 1000), Math.round(match.coverage * 1000),
        match.detected || '-', match.valid ? 1 : 0, 0, thumbBase64 || '-'].join('.');
}

if (typeof module !== 'undefined') module.exports = { encodeStroke, resample, colorMatch, encodePhoto, HUNT };
