// Formato dei messaggi dell'app Zupli (net/Protocol.kt e i ViewPayload dei giochi).
'use strict';
const list = s => (s ? s.split(',').filter(x => x !== '').map(Number) : []);
const flag = s => s === '1';
const rows = (s, names, sep = ':') => (s ? s.split(',').filter(Boolean).map(item => {
    const f = item.split(sep);
    return Object.fromEntries(names.map((n, i) => [n, i === names.length - 1 ? f.slice(i).join(sep) : f[i]]));
}) : []);

// Campi di ogni gioco nell'ordine di encode(); '*' marca le liste di posti, '?' i booleani.
const GAMES = {
    fast_tap_f1: { fields: 'phase lightsCount lightIntervalMs holdDelayMs holding* done* myHolding? myDone? myReactionMs myFalseStart? myTimedOut? countdownMs allOut?', rows: 'seat reactionMs falseStart timedOut score rank' },
    tap_target_seconds: { fields: 'phase targetSec variant holding* done* myHolding? myDone? myStopMs myTimedOut? countdownMs startedAtMs allOut?', rows: 'seat stopMs timedOut disqualified errorMs deltaMs score rank' },
    lowest_unique_number: { fields: 'phase playerCount holding* done* myHolding? myDone? myChoice myNoChoice? remainingMs countdownMs rule winningNumber duplicates* noWinner?', rows: 'seat choice noChoice duplicate winner score rank' },
    mash_tap_circle: { fields: 'phase durationSec holding* done* myHolding? myDone? myTaps liveTaps countdownMs allZero?', rows: 'seat taps score rank' },
    draw_shape: { fields: 'phase shape holding* done* myHolding? myDone? myStroke remainingMs countdownMs allZero?', rows: 'seat accuracy score rank empty stroke' },
    shape_color_memory: { fields: 'phase inputMode sequence holding* done* myHolding? myDone? myPairs mySteps myElapsedMs myTimedOut? countdownMs allZero?', rows: 'seat pairs steps totalPairs totalSteps accuracy score elapsedMs timedOut rank' },
    photo_color_hunt: { fields: 'phase color holding* done* myHolding? myDone? mine remainingMs countdownMs allInvalid?', rows: 'seat accuracy score similarity coverage detected valid noPhoto rank thumb' },
    recall_details: { fields: 'phase sceneId questionId shuffleSeed holding* done* myHolding? myDone? myOption myNoAnswer? myElapsedMs countdownMs allWrong?', rows: 'seat option correct noAnswer score elapsedMs rank' },
    // I testi del quiz sono codificati come in un URL; la risposta giusta arriva solo a manche finita.
    quiz: { fields: 'phase questionId category visualType visualRef timerSec prompt options holding* done* myHolding? myDone? myOption countdownMs remainingMs correctIndex revealNote', rows: 'seat option correct score elapsedMs rank performance bonus' },
};

const unescapeText = s => decodeURIComponent(String(s || '').replace(/\+/g, ' '));
/** Domanda, risposte e figura del quiz in chiaro. */
function quizTexts(s) {
    const ref = unescapeText(s.visualRef);
    return { prompt: unescapeText(s.prompt), options: String(s.options || '').split(',').map(unescapeText), note: unescapeText(s.revealNote),
        flag: /^flag_[a-z_]+$/.test(ref) ? `flags/${ref}.svg` : /^shape_[a-z_]+$/.test(ref) ? `shapes/${ref}.svg` : null,
        map: ref.startsWith('shape_') };
}

function decodePayload(gameId, text) {
    const game = GAMES[gameId];
    if (!game || !text) return null;
    const parts = text.split(';');
    const names = game.fields.split(' ');
    if (parts.length < names.length + 1) return null;
    const out = {};
    names.forEach((name, i) => {
        const key = name.replace(/[*?]$/, '');
        out[key] = name.endsWith('*') ? list(parts[i]) : name.endsWith('?') ? flag(parts[i]) : parts[i];
    });
    out.results = rows(parts.slice(names.length).join(';'), game.rows.split(' '));
    if (gameId === 'quiz') Object.assign(out, quizTexts(out));
    return out;
}

/** Righe per la TV che l'app aggiunge dopo quelle classiche; null con un'app più vecchia. */
function decodeRoom(gameId, lines) {
    if (lines.length < 14) return null;
    const [code, round, max] = lines[5].split('|');
    const flags = text => [...text].map(c => c === '1');
    return { code, round: Number(round), max: Number(max), names: lines[6].split('\t'), totals: list(lines[7]), connected: flags(lines[8]), out: flags(lines[9]),
        looks: lines[10].split('\t').map(l => (l === '-' ? null : Number(l.split(',')[0]))), playing: list(lines[11]),
        result: lines[12] === '-' ? null : lines[12].split('|').map(list), state: decodePayload(gameId, lines[13]), ranking: list(lines[14] || '') };
}

function decodeHost(wire) {
    const lines = String(wire || '').split('\n');
    if (lines[0] === 'L') {
        const settings = (lines[4] || '').split('|');
        return { type: 'lobby', seat: Number(lines[1]), names: lines[2].split('\t').filter(Boolean),
            connected: [...lines[3]].map(c => c !== '0'), gameId: settings[0], mode: settings[3], round: Number(settings[5] || 0) };
    }
    if (lines[0] === 'U') {
        const head = lines[1].split('|');
        const names = lines[2].split('\t').filter(Boolean);
        let result = null;
        if (lines[4] && lines[4] !== '-') {
            const r = lines[4].split('|');
            result = { finishedAtMs: r[0], ranks: list(r[1]), performance: list(r[2]), bonuses: list(r[3]) };
        }
        const payload = lines[5] || '';
        return { type: 'view', gameId: head[0], seat: Number(head[1]), finished: flag(head[3]), names, scores: list(lines[3]),
            result, spectator: payload === 'SPECTATOR', state: decodePayload(head[0], payload) };
    }
    if (lines[0] === 'T') {
        const head = lines[1].split('|');
        return { type: 'tv', gameId: head[0], title: head[1], phase: head[2], finished: flag(head[3]), headline: lines[2],
            names: lines[3].split('\t').filter(Boolean), scores: list(lines[4]), room: decodeRoom(head[0], lines) };
    }
    if (lines[0] === 'X') return { type: 'rejected', reason: lines[1] || '' };
    return null;
}

const clean = text => String(text).replace(/[\t\n|]/g, ' ');
const encodeAction = (type, payload = '') => `A|${clean(type)}|${clean(payload)}`;
const encodeVote = seat => `V|${seat}`;
const encodeInterfere = (seat, kind) => `I|${seat}|${kind}`;

if (typeof module !== 'undefined') module.exports = { GAMES, decodeHost, decodePayload, encodeAction, encodeVote, encodeInterfere };
