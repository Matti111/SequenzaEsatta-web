// Pagina di gioco e schermo condiviso di Zupli: ospite del relay, chi ospita è sempre il telefono con l'app.
'use strict';
const RELAY = 'wss://relay.roncagames.com/relay';
const params = new URLSearchParams(location.search);
const relayUrl = params.get('relay') || RELAY;
const TV = params.has('video');
const LANG = (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
const T = {
    it: {
        holdCard: 'Tieni premuto per fare\niniziare il gioco', holdBtn: 'Tieni\npremuto', readyOf: '{1} di {2} pronti', missing: 'Mancano {1}', startsIn: 'Si parte tra',
        cd_fast_tap_f1: 'Luci spente? Tocca subito!\nSe tocchi prima, sei fuori.', cd_tap_target_seconds: 'Fermati a {1} sec', cd_lowest_unique_number: 'Scegli il numero più basso\nche nessun altro sceglie.',
        cd_mash_tap_circle: 'Tocca il centro più che puoi.', cd_draw_shape: 'Ricalca la sagoma in un solo tratto.\nAppena tocchi, la guida sparisce!', cd_photo_color_hunt: 'Trova il colore intorno a te\ne fotografalo in tempo!',
        cd_shape_color_memory: 'Guarda le forme colorate,\npoi rimettile in ordine.', cd_recall_details: 'Hai 10 secondi per guardare.\nPoi arriva una domanda!',
        cd_quiz: 'Una domanda, quattro risposte.\nIndovina e fai in fretta!', rightAnswer: 'La risposta giusta',
        waitCircle: 'Aspetta', dontTap: 'Non toccare ancora', now: 'Adesso!', fsBody: 'Hai toccato con i semafori accesi.\nSei fuori da questa manche.',
        stopAt: 'Fermati a', sec: 'sec', rhythm: 'Tieni il ritmo a mente', pickCard: 'Il più basso che\nnessuno sceglie', tapNumber: 'Tocca un numero', picked: 'Hai scelto il {1}', canChange: 'Puoi cambiare finché c’è tempo',
        mashCard: 'Tocca il centro\npiù che puoi', centerOnly: 'Vale solo il centro', traceCard: 'Ricalca la sagoma\nin un solo tratto', anywhere: 'Parti da dove vuoi', keepFinger: 'Non staccare il dito',
        watchClosely: 'Guarda bene', ofN: '{1} di {2}', pickShape: 'Scegli la forma', pickColor: 'Scegli il colore', findColor: 'Trova questo colore', tapAnswer: 'Tocca una risposta',
        first: '1°!', rank: '{1}°!', you: '{1} (tu)', wins: 'Vince {1}!', noWinner: 'Nessun vincitore!', yourTime: 'Il tuo tempo', yourNumber: 'Il tuo numero', youDid: 'Hai fatto', yourAccuracy: 'La tua precisione', youRemembered: 'Hai ricordato', youAnswered: 'Hai risposto', haveCode: 'Hai già un codice?', codeHint: 'Scrivi i 5 caratteri che vedi dall’host',
        code: 'Codice stanza', name: 'Il tuo nome', join: 'Entra', watch: 'Guarda su uno schermo', back: 'Torna all’ingresso',
        connecting: 'Collegamento…', offline: 'Chi ospita non è raggiungibile. Riprovo…', wait: 'In attesa di chi ospita',
        hold: 'Tieni premuto quando siete pronti', holding: 'Pronti: {1} / {2}', ready: 'Pronti…', waitOthers: 'Aspetta gli altri',
        results: 'Risultati', round: 'Round finito', go: 'VIA!', tapNow: 'Tocca quando le luci si spengono', falseStart: 'Falsa partenza',
        stop: 'STOP', target: 'Ferma a {1} secondi', CLOSEST: 'vince il più vicino', UNDER_ONLY: 'senza superare', OVER_ONLY: 'mai prima',
        pick: 'Scegli un numero: vince il più basso senza doppioni', confirm: 'Conferma', tap: 'Tocca più che puoi!',
        draw: 'Disegna e chiudi la forma', CIRCLE: 'Cerchio', SQUARE: 'Quadrato', TRIANGLE: 'Triangolo', STAR: 'Stella', retry: 'Forma non chiusa: riprova',
        memorize: 'Memorizza', repeat: 'Ripeti la sequenza', undo: 'Annulla', photo: 'Fotografa qualcosa di questo colore', takePhoto: 'Scatta', noPhoto: 'Non trovo niente',
        RED: 'Rosso', BLUE: 'Blu', GREEN: 'Verde', YELLOW: 'Giallo', ORANGE: 'Arancione', PURPLE: 'Viola', PINK: 'Rosa', WHITE: 'Bianco', BLACK: 'Nero', GRAY: 'Grigio',
        look: 'Guarda bene la scena', spectator: 'Sei fuori: guarda e disturba', vote: 'Vota fuori', splash: 'Schizzo', buzz: 'Vibra', points: 'pt',
        ROOM_NOT_FOUND: 'Stanza inesistente o scaduta', ROOM_FULL: 'Stanza piena', SCREENS_FULL: 'Troppi schermi collegati', closed: 'La stanza è stata chiusa',
        'Match already started.': 'La partita è già iniziata', 'Room is full.': 'Stanza piena', 'Removed from this room.': 'Sei stato rimosso dalla stanza',
    },
    en: {
        holdCard: 'Press and hold to\nstart the game', holdBtn: 'Press &\nhold', readyOf: '{1} of {2} ready', missing: 'Waiting for {1}', startsIn: 'Starting in',
        cd_fast_tap_f1: 'Lights out? Tap immediately!\nTap early and you\'re out.', cd_tap_target_seconds: 'Stop at {1} sec', cd_lowest_unique_number: 'Pick the lowest number\nthat nobody else picks.',
        cd_mash_tap_circle: 'Tap the center as fast as you can.', cd_draw_shape: 'Trace the shape in one stroke.\nAs soon as you touch, the guide hides!', cd_photo_color_hunt: 'Find this color around you\nand snap it in time!',
        cd_shape_color_memory: 'Watch the colored shapes,\nthen put them back in order.', cd_recall_details: 'You have 10 seconds to look.\nThen a question pops up!',
        cd_quiz: 'One question, four answers.\nBe right, be quick!', rightAnswer: 'The right answer',
        waitCircle: 'Wait', dontTap: 'Don\'t tap yet', now: 'Now!', fsBody: 'You tapped while the lights were on.\nYou\'re out of this round.',
        stopAt: 'Stop at', sec: 'sec', rhythm: 'Keep the rhythm in your head', pickCard: 'The lowest that\nnobody picks', tapNumber: 'Tap a number', picked: 'You picked {1}', canChange: 'You can change while time lasts',
        mashCard: 'Tap the center\nas fast as you can', centerOnly: 'Only the center counts', traceCard: 'Trace the shape\nin one stroke', anywhere: 'Start anywhere', keepFinger: 'Don\'t lift your finger',
        watchClosely: 'Watch closely', ofN: '{1} of {2}', pickShape: 'Pick the shape', pickColor: 'Pick the color', findColor: 'Find this color', tapAnswer: 'Tap an answer',
        first: 'First!', rank: '#{1}!', you: '{1} (you)', wins: '{1} wins!', noWinner: 'No winner!', yourTime: 'Your time', yourNumber: 'Your number', youDid: 'You hit', yourAccuracy: 'Your accuracy', youRemembered: 'You remembered', youAnswered: 'Your answer', haveCode: 'Already have a code?', codeHint: 'Type the 5 characters shown by the host',
        code: 'Room code', name: 'Your name', join: 'Join', watch: 'Watch on a screen', back: 'Back to the entrance',
        connecting: 'Connecting…', offline: 'The host is unreachable. Retrying…', wait: 'Waiting for the host',
        hold: 'Press and hold when ready', holding: 'Ready: {1} / {2}', ready: 'Get ready…', waitOthers: 'Wait for the others',
        results: 'Results', round: 'Round over', go: 'GO!', tapNow: 'Tap when the lights go out', falseStart: 'False start',
        stop: 'STOP', target: 'Stop at {1} seconds', CLOSEST: 'closest wins', UNDER_ONLY: 'never over', OVER_ONLY: 'never early',
        pick: 'Pick a number: the lowest unique one wins', confirm: 'Confirm', tap: 'Tap as fast as you can!',
        draw: 'Draw and close the shape', CIRCLE: 'Circle', SQUARE: 'Square', TRIANGLE: 'Triangle', STAR: 'Star', retry: 'Shape not closed: try again',
        memorize: 'Memorize', repeat: 'Repeat the sequence', undo: 'Undo', photo: 'Photograph something of this color', takePhoto: 'Take photo', noPhoto: 'Cannot find it',
        RED: 'Red', BLUE: 'Blue', GREEN: 'Green', YELLOW: 'Yellow', ORANGE: 'Orange', PURPLE: 'Purple', PINK: 'Pink', WHITE: 'White', BLACK: 'Black', GRAY: 'Gray',
        look: 'Look carefully at the scene', spectator: 'You are out: watch and interfere', vote: 'Vote out', splash: 'Splash', buzz: 'Buzz', points: 'pts',
        ROOM_NOT_FOUND: 'Room not found or expired', ROOM_FULL: 'Room is full', SCREENS_FULL: 'Too many screens', closed: 'The room was closed',
    },
}[LANG];
const t = (key, ...args) => (T[key] || key).replace(/\{(\d)\}/g, (_, i) => args[i - 1]);
const GAME_NAMES = {
    fast_tap_f1: 'Fast Tap F1', tap_target_seconds: 'Tap Target', lowest_unique_number: 'Lowest Unique', mash_tap_circle: 'Speed Mash',
    draw_shape: 'Draw Shape', shape_color_memory: 'Shape & Color', photo_color_hunt: 'Photo Hunt', recall_details: 'Recall Details', quiz: 'Quiz',
};

const app = document.getElementById('app');
const h = (tag, props = {}, ...children) => {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
        if (key === 'style') el.style.cssText = value; else if (key in el) el[key] = value; else el.setAttribute(key, value);
    }
    el.append(...children.flat().filter(c => c !== null && c !== false && c !== undefined));
    return el;
};

let code = (params.get('room') || params.get('video') || '').toUpperCase().slice(0, 5);
let myName = (params.get('name') || localStorage.getItem('zupli_name') || '').slice(0, 16);
let socket = null, retry = null, ping = null;

// ---------- relay ----------
const sendEnvelope = message => { if (socket?.readyState === 1) socket.send(JSON.stringify(message)); };
const sendWire = wire => sendEnvelope({ type: 'send', payload: { w: wire } });
const action = (type, payload) => sendWire(encodeAction(type, payload));

function connect() {
    clearTimeout(retry);
    clearInterval(ping);
    socket = new WebSocket(relayUrl);
    socket.onopen = () => {
        sendEnvelope(TV ? { type: 'watch', room: code }
            : { type: 'join', room: code, name: myName, token: localStorage.getItem('zupli_token_' + code) || '' });
    };
    socket.onmessage = event => {
        let message;
        try { message = JSON.parse(event.data); } catch { return; }
        if (message.type === 'ready') {
            if (!TV) {
                // Salvato prima di "attached": una linea caduta riprende lo stesso posto.
                localStorage.setItem('zupli_token_' + code, message.token);
                sendEnvelope({ type: 'attached' });
                ping = setInterval(() => sendWire('ping'), 5000);
            }
            status(message.hostOnline ? '' : t('offline'));
        } else if (message.type === 'host') {
            receive(message.payload || {});
        } else if (message.type === 'hostOffline') {
            status(t('offline'));
        } else if (message.type === 'hostOnline') {
            status('');
        } else if (message.type === 'closed') {
            stop(t('closed'));
        } else if (message.type === 'error') {
            if (message.code === 'IDENTITY_EXPIRED') localStorage.removeItem('zupli_token_' + code);
            else stop(T[message.code] || message.message);
        }
    };
    socket.onclose = () => {
        clearInterval(ping);
        if (socket) { status(t('offline')); retry = setTimeout(connect, 2000); }
    };
}

function stop(reason) {
    const old = socket;
    socket = null;
    clearTimeout(retry);
    clearInterval(ping);
    old?.close();
    localStorage.removeItem('zupli_token_' + code);
    leaveScreen();
    entry(reason);
}

const status = text => { const el = document.getElementById('status'); if (el) el.textContent = text; };

// ---------- disegni ----------
const SVG = 'http://www.w3.org/2000/svg';
const svg = (viewBox, inner) => {
    const el = document.createElementNS(SVG, 'svg');
    el.setAttribute('viewBox', viewBox);
    el.innerHTML = inner; // solo disegni costanti della pagina, mai testi ricevuti
    return el;
};
const SHAPE_PATHS = {
    T: '<path d="M50 8 94 86H6Z"/>', Q: '<rect x="12" y="12" width="76" height="76" rx="8"/>',
    C: '<circle cx="50" cy="50" r="42"/>', S: '<path d="M50 6 61 38H94L67 57 78 90 50 70 22 90 33 57 6 38H39Z"/>',
};
const shapeIcon = (key, color = '#4A1F10') => svg('0 0 100 100', `<g fill="${color}">${SHAPE_PATHS[key]}</g>`);

/** L'avatar dell'app (ui/components/Avatar.kt): colore e occhi dipendono dal posto. */
const AVATAR_COLORS = ['#FF3EA5', '#F2E04A', '#FF8C69', '#17D9C6', '#7B5CFF', '#3FA9FF', '#14B87A'];
const eye = (x, y, r, px = x, py = y, pr = r / 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#1B2440" stroke-width="3.5"/><circle cx="${px}" cy="${py}" r="${pr}" fill="#1B2440"/>`;
const EYES = [
    eye(35, 38, 10, 38, 40, 5) + eye(65, 38, 10, 68, 40, 5),
    eye(34, 39, 9, 38, 41, 4.5) + eye(66, 36, 12.5, 60, 33, 5.2),
    [35, 65].map(x => eye(x, 38, 10, x, 42, 4.5) + `<path d="M${x - 10} 38a10 10 0 0 1 20 0Z" fill="#9AA6BC" stroke="#1B2440" stroke-width="3"/>`).join(''),
    [35, 65].map(x => `<path transform="translate(${x} 39) scale(.9)" d="M0 9C-14 0-12-12-5.5-12-2.500-12 0-9 0-7 0-9 2.500-12 5.500-12 12-12 14 0 0 9Z" fill="#FF3EA5" stroke="#1B2440" stroke-width="3.2"/>`).join(''),
];
function avatar(seat, name) {
    const el = svg('0 0 100 100', `<circle cx="50" cy="50" r="50" fill="${AVATAR_COLORS[seat % 7]}"/>`
        + '<text x="50" y="84" text-anchor="middle" font-size="60" font-weight="800" fill="#fff" stroke="#1B2440" stroke-width="4.5" paint-order="stroke"></text>' + EYES[seat % 4]);
    el.querySelector('text').textContent = (name.trim()[0] || '?').toUpperCase();
    el.classList.add('avatar');
    return el;
}

// ---------- schermate ----------
let screenKey = '', timers = [], frame = 0, updater = null;
function leaveScreen() {
    screenKey = '';
    updater = null;
    timers.forEach(clearTimeout);
    timers = [];
    cancelAnimationFrame(frame);
    document.body.className = '';
    app.classList.remove('tv');
}
/** Ricostruisce la pagina solo quando cambia [key]; gli aggiornamenti della stessa fase passano a update. */
function show(key, build) {
    if (key === screenKey) { updater?.(); return; }
    leaveScreen();
    screenKey = key;
    app.replaceChildren(h('p', { id: 'status', role: 'status' }));
    updater = build(el => app.append(el)) || null;
    updater?.();
}
const animate = step => { const loop = now => { if (step(now) !== false) frame = requestAnimationFrame(loop); }; frame = requestAnimationFrame(loop); };
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const seconds = ms => Math.max(0, Math.ceil(ms / 1000));
const title = text => h('h1', {}, text);
const card = (cls, ...children) => h('div', { className: 'card ' + cls }, ...children);
const badge = () => h('div', { className: 'badge' });
const note = text => h('p', { className: 'peach' }, text);
/** Cerchio che reagisce al primo contatto, non al rilascio. */
const circle = (cls, onDown, ...children) => h('button', { type: 'button', className: 'round ' + cls, onpointerdown: e => { e.preventDefault(); onDown(e); } }, ...children);

function waiting(add) {
    add(h('div', { className: 'badge' }, t('waitOthers')));
}

function entry(error = '') {
    leaveScreen();
    const codeInput = h('input', { value: code, maxLength: 5, placeholder: t('code'), autocapitalize: 'characters', ariaLabel: t('code') });
    const nameInput = h('input', { value: myName, maxLength: 16, placeholder: t('name'), ariaLabel: t('name') });
    const start = () => {
        code = codeInput.value.trim().toUpperCase();
        myName = nameInput.value.trim();
        if (!/^Z[A-HJ-NP-Z2-9]{4}$/.test(code)) return status(t('ROOM_NOT_FOUND'));
        if (!TV && !myName) return nameInput.focus();
        localStorage.setItem('zupli_name', myName);
        show('connecting', add => add(h('h2', {}, t('connecting'))));
        connect();
    };
    document.body.className = 'wave-lobby';
    app.replaceChildren(title('Zupli Party Game'), h('p', { id: 'status', role: 'status' }, error),
        card('', h('h2', {}, t('haveCode')), h('small', {}, t('codeHint')), codeInput, TV ? '' : nameInput),
        h('button', { className: 'btn', onclick: start }, TV ? t('watch') : t('join')),
        TV ? '' : h('button', { className: 'btn light', onclick: () => location.assign('?video=' + encodeURIComponent(codeInput.value.trim())) }, t('watch')),
        h('a', { href: '../', className: 'link' }, t('back')));
}

function receive(payload) {
    if (payload.fx === 'SPLASH') {
        const splash = document.getElementById('splash');
        splash.classList.add('on');
        setTimeout(() => splash.classList.remove('on'), 900);
    } else if (payload.fx === 'VIBRATE') navigator.vibrate?.(300);
    const message = decodeHost(payload.w);
    if (!message) return;
    if (message.type === 'rejected') return stop(t(message.reason));
    status('');
    if (message.type === 'tv') return tvScreen(message);
    if (message.type === 'lobby') return lobbyScreen(message);
    gameScreen(message, payload.match || 0);
}

const people = (names, mine, ready = [], offline = []) => h('div', { className: 'people' }, names.map((name, seat) =>
    h('div', { className: 'person' + (ready.includes(seat) ? ' ready' : '') + (offline[seat] ? ' off' : '') }, avatar(seat, name), seat === mine ? t('you', name) : name)));

/** Classifica su cartoncino: [rows] già in ordine. */
const ranking = rows => h('div', { className: 'list' }, rows.map(r => h('div', { className: 'line' + (r.me ? ' me' : '') },
    avatar(r.seat, r.name), h('div', { className: 'who' }, r.me ? t('you', r.name) : r.name, r.detail ? h('small', {}, r.detail) : null), h('div', { className: 'pts' }, r.points))));

function lobbyScreen(lobby) {
    show('lobby ' + JSON.stringify(lobby), add => {
        document.body.className = 'wave-lobby';
        add(title(GAME_NAMES[lobby.gameId] || lobby.gameId));
        add(h('div', { className: 'code' }, code));
        add(people(lobby.names, lobby.seat, [], lobby.connected.map(c => !c)));
        add(h('div', { className: 'badge' }, t('wait')));
    });
}

/** Con un'app vecchia mancano le righe per la TV: resta la classifica semplice. */
function tvScreen(view) {
    if (view.room) return drawTv(view);
    show('tv ' + JSON.stringify(view), add => {
        app.classList.add('tv');
        const order = view.names.map((_, i) => i).sort((a, b) => view.scores[b] - view.scores[a]);
        add(title(view.title || GAME_NAMES[view.gameId] || 'Zupli'));
        add(h('div', { className: 'code' }, code));
        if (!view.headline.includes(':')) add(h('h2', {}, view.headline));
        add(ranking(order.map(seat => ({ seat, name: view.names[seat], points: `${view.scores[seat] ?? 0} ${t('points')}` }))));
    });
}

function gameScreen(view, match) {
    const state = view.state;
    if (view.finished) {
        return show(`done ${match} ${view.result?.finishedAtMs}`, add => resultScreen(add, view));
    }
    if (view.spectator) return show(`spectator ${match}`, add => spectatorScreen(add, view));
    if (!state) return;
    const key = `${view.gameId} ${match} ${state.phase}`;
    current = view;
    if (state.phase === 'HOLD') return show(key, holdScreen);
    if (state.phase === 'COUNTDOWN') {
        return show(key, add => {
            const big = h('b', {}, '3');
            const ring = h('div', { className: 'count' }, h('div', {}, t('startsIn'), big));
            add(title(GAME_NAMES[view.gameId] || ''));
            add(card('tilt', h('p', { className: 'big-line' }, t('cd_' + view.gameId, state.targetSec))));
            add(ring);
            const end = performance.now() + 3000;
            animate(now => {
                big.textContent = seconds(end - now) || '';
                ring.style.setProperty('--turn', Math.max(0, (end - now) / 3000 * 360) + 'deg');
                return now < end;
            });
        });
    }
    if (state.myDone) {
        return show(key + ' sent', add => {
            add(title(GAME_NAMES[view.gameId] || ''));
            waiting(add);
            const progress = h('div', { className: 'clock' });
            const chips = h('div', {});
            add(progress);
            add(chips);
            return () => {
                progress.textContent = `${current.state.done.length} / ${current.names.length}`;
                chips.replaceChildren(people(current.names, current.seat, current.state.done));
            };
        });
    }
    show(key, add => PLAY[view.gameId](add, state, view));
}
let current = null;

function holdScreen(add) {
    document.body.className = 'wave-hold';
    let held = false;
    const count = h('h2', {});
    const missing = note('');
    const chips = h('div', {});
    const button = h('button', { type: 'button', className: 'round' }, t('holdBtn'));
    const set = on => { if (on === held) return; held = on; button.classList.toggle('held', on); action('hold', on ? '1' : '0'); };
    button.onpointerdown = e => { button.setPointerCapture(e.pointerId); set(true); };
    button.onpointerup = button.onpointercancel = () => set(false);
    button.oncontextmenu = e => e.preventDefault();
    add(title(GAME_NAMES[current.gameId] || ''));
    add(card('tilt', h('p', { className: 'big-line' }, t('holdCard'))));
    add(count);
    add(missing);
    add(chips);
    add(button);
    return () => {
        const holding = current.state.holding;
        const rest = current.names.filter((_, seat) => !holding.includes(seat));
        count.textContent = t('readyOf', holding.length, current.names.length);
        missing.textContent = rest.length ? t('missing', rest.slice(0, 3).join(', ')) : '';
        chips.replaceChildren(people(current.names, current.seat, holding));
    };
}

const SHAPES = SHAPE_PATHS;
const COLORS = { Y: '#FDD835', R: '#E53935', G: '#43A047', B: '#1E88E5' };

/** La sagoma da ricalcare (stessi vertici di ShapeAccuracyScorer.targetContour). */
function guide(shape) {
    const around = (n, radius) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n, r = radius(i); return [Math.cos(a) * r, Math.sin(a) * r]; });
    const points = shape === 'SQUARE' ? [[-1, -1], [1, -1], [1, 1], [-1, 1]] : shape === 'TRIANGLE' ? around(3, () => 1) : shape === 'STAR' ? around(10, i => i % 2 ? 0.42 : 1) : around(72, () => 1);
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const midX = (Math.max(...xs) + Math.min(...xs)) / 2, midY = (Math.max(...ys) + Math.min(...ys)) / 2;
    return points.map(p => [0.5 + (p[0] - midX) / size * 0.72, 0.5 + (p[1] - midY) / size * 0.72]);
}

const PLAY = {
    fast_tap_f1(add, s) {
        const count = Number(s.lightsCount) || 5, interval = Number(s.lightIntervalMs), hold = Math.min(3000, Math.max(200, Number(s.holdDelayMs)));
        const goAt = count * interval + hold;
        const lights = Array.from({ length: count }, () => h('i', {}, h('b'), h('b')));
        const label = h('span', {}, t('waitCircle'));
        const hint = h('h2', {}, t('dontTap'));
        let sent = false, goTime = 0;
        const start = performance.now();
        const finish = (type, payload) => { if (!sent) { sent = true; action(type, payload); } };
        const box = circle('light big-round', () => {
            if (sent) return;
            const now = performance.now();
            if (!goTime) {
                document.body.className = 'false-start';
                label.textContent = '✕';
                hint.textContent = t('falseStart');
                app.append(h('p', {}, t('fsBody')));
                finish('false_start');
            } else { const ms = Math.max(0, Math.round(now - goTime)); label.textContent = ms + ' ms'; finish('result', ms); }
        }, label);
        add(title(GAME_NAMES.fast_tap_f1));
        add(h('div', { className: 'gantry' }, lights));
        add(box);
        add(hint);
        animate(now => {
            const elapsed = now - start;
            const lit = elapsed >= goAt ? 0 : Math.min(count, Math.floor(elapsed / interval) + 1);
            lights.forEach((el, i) => el.classList.toggle('lit', i < lit));
            if (!sent && !goTime && elapsed >= goAt) { goTime = now; box.classList.add('go'); label.textContent = t('go'); hint.textContent = t('now'); }
            if (goTime && now - goTime >= 10000) finish('timeout');
            return !sent;
        });
    },
    tap_target_seconds(add, s) {
        const clock = h('div', { className: 'clock' });
        let sent = false;
        const start = performance.now();
        add(title(GAME_NAMES.tap_target_seconds));
        add(card('tilt', h('small', {}, t('stopAt')), h('div', { className: 'value' }, `${s.targetSec} ${t('sec')}`), h('small', {}, t(s.variant))));
        add(clock);
        add(circle('big-round', () => { if (!sent) { sent = true; action('stop', Math.round(performance.now() - start)); } }, t('stop')));
        add(note(t('rhythm')));
        animate(now => {
            const elapsed = now - start;
            clock.textContent = (elapsed / 1000).toFixed(2);
            // Il cronometro sfuma e sparisce, come nell'app.
            clock.style.opacity = Math.min(1, Math.max(0, (2500 - elapsed) / 1500));
            if (!sent && elapsed >= 30000) { sent = true; action('timeout'); }
            return !sent;
        });
    },
    lowest_unique_number(add, s) {
        let picked = 0, sent = false;
        const clock = badge();
        const hint = note(t('tapNumber'));
        const lock = () => { if (sent) return; sent = true; if (picked) action('lock', picked); else action('no_choice'); };
        const confirm = h('button', { className: 'btn', disabled: true, onclick: lock }, t('confirm'));
        const tiles = Array.from({ length: Number(s.playerCount) }, (_, i) => h('button', { className: 'tile', onclick: () => {
            picked = i + 1;
            confirm.disabled = false;
            hint.textContent = `${t('picked', picked)}\n${t('canChange')}`;
            tiles.forEach((b, j) => b.classList.toggle('on', j === i));
        } }, i + 1));
        add(title(GAME_NAMES.lowest_unique_number));
        add(card('tilt', h('p', { className: 'big-line' }, t('pickCard'))));
        add(clock);
        add(h('div', { className: 'tiles', style: `grid-template-columns:repeat(${tiles.length > 9 ? 4 : tiles.length > 4 ? 3 : 2},1fr)` }, tiles));
        add(hint);
        add(confirm);
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (now >= end) lock(); return !sent; });
    },
    mash_tap_circle(add, s) {
        let taps = 0, sent = 0, lastSent = 0, over = false;
        const counter = h('span', {}, '0');
        const clock = badge();
        const end = performance.now() + Number(s.durationSec) * 1000;
        add(title(GAME_NAMES.mash_tap_circle));
        add(card('tilt', h('p', { className: 'big-line' }, t('mashCard'))));
        add(clock);
        add(circle('big-round', () => { if (!over) counter.textContent = ++taps; }, counter));
        add(note(t('centerOnly')));
        animate(now => {
            clock.textContent = seconds(end - now);
            if (taps > sent && now - lastSent >= 200) { sent = taps; lastSent = now; action('progress', taps); }
            if (now >= end) { over = true; action('finish', taps); return false; }
        });
    },
    draw_shape(add, s) {
        const canvas = h('canvas', { width: 600, height: 600, className: 'board' });
        const ctx = canvas.getContext('2d');
        const clock = badge();
        const hint = note(t('anywhere'));
        const target = guide(s.shape);
        let points = [], drawing = false, sent = false, touched = false;
        const submit = stroke => { sent = true; drawing = false; action('submit', stroke); };
        const at = e => { const box = canvas.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)), Math.min(1, Math.max(0, (e.clientY - box.top) / box.height))]; };
        const line = (list, color, width, close) => {
            ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
            list.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] * 600, p[1] * 600));
            if (close) ctx.closePath();
            ctx.stroke();
        };
        const paint = () => {
            ctx.clearRect(0, 0, 600, 600);
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            if (!touched) line(target, '#17877C', 8, true);
            line(points, '#A81C5C', 12, false);
        };
        canvas.onpointerdown = e => { if (sent) return; canvas.setPointerCapture(e.pointerId); drawing = touched = true; points = [at(e)]; hint.textContent = t('keepFinger'); paint(); };
        canvas.onpointermove = e => { if (drawing) { points.push(at(e)); paint(); } };
        canvas.onpointerup = () => {
            if (!drawing) return;
            drawing = false;
            const stroke = encodeStroke(points);
            if (stroke === '-') { hint.textContent = t('retry'); points = []; paint(); } else submit(stroke);
        };
        add(title(GAME_NAMES.draw_shape));
        add(card('tilt', h('p', { className: 'big-line' }, t('traceCard')), h('small', {}, t(s.shape))));
        add(clock);
        add(canvas);
        add(hint);
        paint();
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (!sent && now >= end) submit(encodeStroke(points)); return !sent; });
    },
    shape_color_memory(add, s) {
        const sequence = s.sequence.split(/[^TQCSYRGB]+/).join('').match(/../g) || [];
        const heading = card('tilt', h('p', { className: 'big-line' }, t('watchClosely')));
        const position = h('h2', {});
        const stage = h('div', { className: 'stage' });
        const slots = h('div', { className: 'slots' });
        const clock = badge();
        const pick = h('div', { className: 'tiles', style: 'grid-template-columns:1fr 1fr' });
        const entries = [];
        const undo = h('button', { className: 'btn light', onclick: () => { if (entries.length) { const last = entries[entries.length - 1]; if (last[1] !== '-') last[1] = '-'; else entries.pop(); draw(); } } }, t('undo'));
        let sent = false, inputStart = 0;
        const submit = timedOut => {
            if (sent) return;
            sent = true;
            const elapsed = inputStart ? Math.min(30000, Math.round(performance.now() - inputStart)) : 30000;
            action('submit', `${elapsed}_${entries.map(e => e.join('')).join('.') || '-'}_${timedOut ? 1 : 0}`);
        };
        const draw = () => {
            slots.replaceChildren(...sequence.map((_, i) => h('span', { className: entries[i] ? 'full' : '' }, entries[i] ? shapeIcon(entries[i][0], COLORS[entries[i][1]]) : '')));
            const last = entries[entries.length - 1];
            const choosingShape = !last || last[1] !== '-';
            heading.firstChild.textContent = t(choosingShape ? 'pickShape' : 'pickColor');
            pick.replaceChildren(...(choosingShape
                ? Object.keys(SHAPES).map(key => h('button', { className: 'tile', ariaLabel: key, onclick: () => { entries.push([key, '-']); draw(); } }, shapeIcon(key)))
                : Object.entries(COLORS).map(([key, hex]) => h('button', { className: 'tile', style: `background:${hex}`, ariaLabel: key, onclick: () => {
                    last[1] = key;
                    if (entries.length >= sequence.length) submit(false); else draw();
                } }))));
        };
        add(title(GAME_NAMES.shape_color_memory));
        add(heading); add(position); add(stage);
        const start = performance.now();
        sequence.forEach((pair, i) => {
            later(i * 1250, () => { position.textContent = t('ofN', i + 1, sequence.length); stage.replaceChildren(shapeIcon(pair[0], COLORS[pair[1]])); });
            later(i * 1250 + 1000, () => stage.replaceChildren());
        });
        later(sequence.length * 1250, () => {
            inputStart = performance.now();
            position.remove();
            stage.remove();
            app.append(clock, slots, pick, undo);
            draw();
        });
        animate(now => {
            if (inputStart) clock.textContent = seconds(inputStart + 30000 - now);
            if (inputStart && now - inputStart >= 30000) submit(true);
            return !sent;
        });
    },
    photo_color_hunt(add, s) {
        let sent = false;
        const clock = badge();
        const input = h('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
        input.onchange = async () => {
            const file = input.files?.[0];
            if (!file || sent) return;
            const image = await createImageBitmap(file);
            const scaled = max => {
                const ratio = Math.min(1, max / Math.max(image.width, image.height));
                const canvas = h('canvas', { width: Math.max(1, Math.round(image.width * ratio)), height: Math.max(1, Math.round(image.height * ratio)) });
                canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
                return canvas;
            };
            const small = scaled(128);
            const match = colorMatch(small.getContext('2d').getImageData(0, 0, small.width, small.height).data, small.width, small.height, s.color);
            if (sent) return;
            sent = true;
            action('submit', encodePhoto(match, scaled(96).toDataURL('image/jpeg', 0.6).split(',')[1]));
        };
        add(title(GAME_NAMES.photo_color_hunt));
        add(card('tilt', h('p', { className: 'big-line' }, t('findColor')), h('div', { className: 'swatch', style: `background:#${HUNT[s.color].toString(16).padStart(6, '0')}` }), h('h2', {}, t(s.color))));
        add(clock);
        add(input);
        add(circle('', () => {}, t('takePhoto')));
        app.lastChild.onpointerdown = null;
        app.lastChild.onclick = () => input.click();
        add(h('button', { className: 'btn light', onclick: () => { if (!sent) { sent = true; action('no_photo'); } } }, t('noPhoto')));
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (!sent && now >= end) { sent = true; action('no_photo'); } return !sent; });
    },
    recall_details(add, s) {
        const clock = badge();
        const body = h('div', { className: 'tiles' });
        add(title(GAME_NAMES.recall_details));
        add(clock);
        add(body);
        const key = screenKey;
        fetch(`img/${encodeURIComponent(s.sceneId)}.json`).then(r => r.json()).then(scene => {
            if (screenKey !== key) return;
            const question = scene.questions.find(q => q.id === s.questionId) || scene.questions[0];
            let sent = false, answerStart = 0;
            const send = (type, payload) => { if (!sent) { sent = true; action(type, payload); } };
            body.replaceChildren(h('h2', {}, t('watchClosely')), h('img', { className: 'scene', src: `img/${encodeURIComponent(s.sceneId)}.jpg`, alt: '' }));
            const start = performance.now();
            later(10000, () => {
                answerStart = performance.now();
                const order = question.options.map((_, i) => i).sort(() => Math.random() - 0.5);
                body.replaceChildren(card('tilt', h('p', { className: 'big-line' }, question.prompt[LANG])), note(t('tapAnswer')),
                    ...order.map(i => h('button', { className: 'btn light', onclick: () => send('answer', `${i}_${Math.round(performance.now() - answerStart)}`) }, question.options[i][LANG])));
            });
            animate(now => {
                clock.textContent = seconds(answerStart ? answerStart + 10000 - now : start + 10000 - now);
                if (answerStart && now - answerStart >= 10000) send('no_answer');
                return !sent;
            });
        });
    },
    quiz(add, s) {
        const clock = badge();
        const timer = Number(s.timerSec) * 1000;
        const end = performance.now() + Number(s.remainingMs);
        let sent = false;
        const send = (type, payload) => { if (!sent) { sent = true; action(type, payload); } };
        add(title(GAME_NAMES.quiz));
        if (s.flag) add(h('img', { className: s.map ? 'flag map' : 'flag', src: s.flag, alt: '' }));
        if (!s.flag && s.category === 'cocktails') add(h('p', { className: 'badge' }, '🍸 Cocktail'));
        add(card(s.flag ? 'tilt' : 'tilt question', h('p', { className: 'big-line' }, s.prompt)));
        add(clock);
        const buttons = s.options.map((option, i) => h('button', { className: 'tile answer', onclick: () => {
            if (sent) return;
            buttons[i].classList.add('on');
            send('answer', `${i}_${Math.max(0, Math.round(timer - (end - performance.now())))}`);
        } }, option));
        add(h('div', { className: 'tiles', style: 'grid-template-columns:1fr 1fr' }, buttons));
        animate(now => { clock.textContent = seconds(end - now); if (now >= end) send('no_answer'); return !sent; });
    },
};

function detailOf(gameId, row) {
    if (!row) return '';
    const ms = v => Number(v) < 0 ? '—' : (Number(v) / 1000).toFixed(2) + ' s';
    return {
        fast_tap_f1: () => row.falseStart === '1' ? t('falseStart') : Number(row.reactionMs) < 0 ? '—' : row.reactionMs + ' ms',
        tap_target_seconds: () => ms(row.stopMs),
        lowest_unique_number: () => Number(row.choice) > 0 ? '#' + row.choice : '—',
        mash_tap_circle: () => row.taps + ' tap',
        draw_shape: () => Number(row.accuracy) / 10 + '%',
        shape_color_memory: () => Number(row.accuracy) / 10 + '%',
        photo_color_hunt: () => Number(row.accuracy) / 10 + '%',
        recall_details: () => row.correct === '1' ? '✓' : '✗',
        quiz: () => row.correct === '1' ? '✓' : '✗',
    }[gameId]?.() ?? '';
}

const YOURS = {
    fast_tap_f1: 'yourTime', tap_target_seconds: 'yourTime', lowest_unique_number: 'yourNumber', mash_tap_circle: 'youDid',
    draw_shape: 'yourAccuracy', photo_color_hunt: 'yourAccuracy', shape_color_memory: 'youRemembered', recall_details: 'youAnswered', quiz: 'youAnswered',
};

function resultScreen(add, view) {
    document.body.className = 'wave-end';
    const ranks = view.result?.ranks || [];
    // In spettatore i posti dei risultati sono quelli del round, non della stanza: si mostrano solo i punti.
    const rowOf = seat => view.spectator ? null : view.state?.results.find(r => Number(r.seat) === seat);
    const order = view.names.map((_, i) => i).sort((a, b) => (ranks[a] ?? 99) - (ranks[b] ?? 99));
    const winner = view.names[order[0]] || '';
    const mine = rowOf(view.seat);
    const myRank = ranks[view.seat];
    add(title(!view.spectator && myRank ? (myRank === 1 ? t('first') : t('rank', myRank)) : t('results')));
    if (mine) add(card('tilt', h('small', {}, t(YOURS[view.gameId])), h('div', { className: 'value' }, detailOf(view.gameId, mine)),
        winner ? h('div', { className: 'pill' }, t('wins', winner)) : null));
    const s = view.state;
    if (view.gameId === 'quiz' && s && s.options[s.correctIndex]) {
        if (s.flag) add(h('img', { className: s.map ? 'flag map' : 'flag', src: s.flag, alt: '' }));
        else add(card('', h('p', { className: 'big-line' }, s.prompt)));
        add(card('', h('small', {}, t('rightAnswer')), h('div', { className: 'value' }, s.options[s.correctIndex])));
    }
    add(ranking(order.map(seat => ({ seat, name: view.names[seat], me: !view.spectator && seat === view.seat, detail: detailOf(view.gameId, rowOf(seat)), points: `${view.scores[seat] ?? 0} ${t('points')}` }))));
    const thumbs = (view.state?.results || []).filter(r => r.thumb && r.thumb !== '-');
    if (thumbs.length) add(h('div', { className: 'thumbs' }, thumbs.map(r => h('figure', {}, h('img', { src: 'data:image/jpeg;base64,' + r.thumb, alt: '' }), h('figcaption', {}, view.names[Number(r.seat)] || '')))));
    add(h('div', { className: 'badge' }, t('wait')));
}

function spectatorScreen(add, view) {
    add(title(t('spectator')));
    view.names.forEach((name, seat) => {
        if (seat === view.seat) return;
        add(card('', h('div', { className: 'line' }, avatar(seat, name), h('div', { className: 'who' }, name)),
            h('div', { className: 'row' },
                h('button', { className: 'btn', onclick: () => sendWire(encodeVote(seat)) }, t('vote')),
                h('button', { className: 'btn berry', onclick: () => sendWire(encodeInterfere(seat, 'SPLASH')) }, t('splash')),
                h('button', { className: 'btn berry', onclick: () => sendWire(encodeInterfere(seat, 'VIBRATE')) }, t('buzz')))));
    });
}

entry();
if (/^Z[A-HJ-NP-Z2-9]{4}$/.test(code) && (TV || myName)) app.querySelector('button').click();
