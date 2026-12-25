// Pagina di gioco e schermo condiviso di Zupli: ospite del relay, chi ospita è sempre il telefono con l'app.
'use strict';
const RELAY = 'wss://relay.roncagames.com/relay';
const params = new URLSearchParams(location.search);
const relayUrl = params.get('relay') || RELAY;
const TV = params.has('video');
const LANG = (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
const T = {
    it: {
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
    draw_shape: 'Draw Shape', shape_color_memory: 'Shape & Color', photo_color_hunt: 'Photo Hunt', recall_details: 'Recall Details',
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

// ---------- schermate ----------
let screenKey = '', timers = [], frame = 0, updater = null;
function leaveScreen() {
    screenKey = '';
    updater = null;
    timers.forEach(clearTimeout);
    timers = [];
    cancelAnimationFrame(frame);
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
    app.replaceChildren(h('h1', {}, 'Zupli Party Game'), h('p', { id: 'status', role: 'status' }, error),
        codeInput, TV ? '' : nameInput, h('button', { onclick: start }, TV ? t('watch') : t('join')),
        TV ? '' : h('button', { onclick: () => location.assign('?video=' + encodeURIComponent(codeInput.value.trim())) }, t('watch')),
        h('a', { href: '../', style: 'color:#17D9C6' }, t('back')));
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

const playerList = (names, detail, mine, offline = []) => h('div', { className: 'players' }, names.map((name, seat) =>
    h('div', { className: (seat === mine ? 'me ' : '') + (offline[seat] ? 'off' : '') }, h('span', {}, name), h('b', {}, detail?.(seat) ?? ''))));

function lobbyScreen(lobby) {
    show('lobby ' + JSON.stringify(lobby), add => {
        add(h('h1', {}, code));
        add(h('p', {}, GAME_NAMES[lobby.gameId] || lobby.gameId));
        add(playerList(lobby.names, null, lobby.seat, lobby.connected.map(c => !c)));
        add(h('p', { className: 'muted' }, t('wait')));
    });
}

function tvScreen(view) {
    app.classList.add('tv');
    show('tv ' + JSON.stringify(view), add => {
        const order = view.names.map((_, i) => i).sort((a, b) => view.scores[b] - view.scores[a]);
        add(h('h1', {}, view.title || GAME_NAMES[view.gameId] || 'Zupli'));
        add(h('p', {}, `${t('code')}: ${code}`));
        if (!view.headline.startsWith('DONE:') && !view.headline.includes(':')) add(h('h2', {}, view.headline));
        add(playerList(order.map(i => view.names[i]), seat => `${view.scores[order[seat]] ?? 0} ${t('points')}`));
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
            const big = h('div', { className: 'big' }, '3');
            add(h('h2', {}, t('ready')));
            add(big);
            const end = performance.now() + 3000;
            animate(now => { big.textContent = seconds(end - now) || ''; return now < end; });
        });
    }
    if (state.myDone) {
        return show(key + ' sent', add => {
            add(h('h2', {}, t('waitOthers')));
            const progress = h('p', { className: 'big' });
            add(progress);
            return () => { progress.textContent = `${current.state.done.length} / ${current.names.length}`; };
        });
    }
    show(key, add => PLAY[view.gameId](add, state, view));
}
let current = null;

function holdScreen(add) {
    let held = false;
    const count = h('p', {});
    const pad = h('div', { className: 'pad' }, h('h2', {}, t('hold')), count);
    const set = on => { if (on === held) return; held = on; pad.classList.toggle('held', on); action('hold', on ? '1' : '0'); };
    pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); set(true); };
    pad.onpointerup = pad.onpointercancel = () => set(false);
    add(h('h1', {}, GAME_NAMES[current.gameId] || ''));
    add(pad);
    return () => { count.textContent = t('holding', current.state.holding.length, current.names.length); };
}

/** Bottone che reagisce al primo contatto, non al rilascio. */
const pad = (onDown, ...children) => h('div', { className: 'pad', onpointerdown: e => { e.preventDefault(); onDown(e); } }, ...children);
const SHAPES = { T: '▲', Q: '■', C: '●', S: '★' };
const COLORS = { Y: '#FDD835', R: '#E53935', G: '#43A047', B: '#1E88E5' };

const PLAY = {
    fast_tap_f1(add, s) {
        const count = Number(s.lightsCount) || 5, interval = Number(s.lightIntervalMs), hold = Math.min(3000, Math.max(200, Number(s.holdDelayMs)));
        const goAt = count * interval + hold;
        const lights = Array.from({ length: count }, () => h('i'));
        const label = h('div', { className: 'big' });
        let sent = false, goTime = 0;
        const start = performance.now();
        const finish = (type, payload) => { if (!sent) { sent = true; action(type, payload); } };
        const box = pad(() => {
            if (sent) return;
            const now = performance.now();
            if (!goTime) { label.textContent = t('falseStart'); finish('false_start'); }
            else { const ms = Math.max(0, Math.round(now - goTime)); label.textContent = ms + ' ms'; finish('result', ms); }
        }, label);
        add(h('div', { className: 'lights' }, lights));
        add(h('p', {}, t('tapNow')));
        add(box);
        animate(now => {
            const elapsed = now - start;
            const lit = elapsed >= goAt ? 0 : Math.min(count, Math.floor(elapsed / interval) + 1);
            lights.forEach((el, i) => el.classList.toggle('lit', i < lit));
            if (!sent && !goTime && elapsed >= goAt) { goTime = now; box.classList.add('go'); label.textContent = t('go'); }
            if (goTime && now - goTime >= 10000) finish('timeout');
            return !sent;
        });
    },
    tap_target_seconds(add, s) {
        const clock = h('div', { className: 'big' });
        let sent = false;
        const start = performance.now();
        add(h('h2', {}, t('target', s.targetSec)));
        add(h('p', {}, t(s.variant)));
        add(pad(() => { if (!sent) { sent = true; action('stop', Math.round(performance.now() - start)); } }, clock, h('h2', {}, t('stop'))));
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
        const clock = h('div', { className: 'big' });
        const lock = () => { if (sent) return; sent = true; if (picked) action('lock', picked); else action('no_choice'); };
        const confirm = h('button', { disabled: true, onclick: lock }, t('confirm'));
        const buttons = Array.from({ length: Number(s.playerCount) }, (_, i) => h('button', { onclick: () => {
            picked = i + 1;
            confirm.disabled = false;
            buttons.forEach((b, j) => b.classList.toggle('on', j === i));
        } }, i + 1));
        add(h('p', {}, t('pick')));
        add(clock);
        add(h('div', { className: 'grid', style: `grid-template-columns:repeat(${buttons.length > 9 ? 4 : buttons.length > 4 ? 3 : 2},1fr)` }, buttons));
        add(confirm);
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (now >= end) lock(); return !sent; });
    },
    mash_tap_circle(add, s) {
        let taps = 0, sent = 0, lastSent = 0, over = false;
        const counter = h('div', { className: 'big' }, '0');
        const clock = h('h2', {});
        const end = performance.now() + Number(s.durationSec) * 1000;
        add(h('p', {}, t('tap')));
        add(clock);
        add(pad(() => { if (!over) counter.textContent = ++taps; }, counter));
        animate(now => {
            clock.textContent = seconds(end - now);
            if (taps > sent && now - lastSent >= 200) { sent = taps; lastSent = now; action('progress', taps); }
            if (now >= end) { over = true; action('finish', taps); return false; }
        });
    },
    draw_shape(add, s) {
        const canvas = h('canvas', { width: 600, height: 600 });
        const ctx = canvas.getContext('2d');
        const clock = h('h2', {});
        const hint = h('p', {});
        let points = [], drawing = false, sent = false;
        const submit = stroke => { sent = true; drawing = false; action('submit', stroke); };
        const at = e => { const box = canvas.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)), Math.min(1, Math.max(0, (e.clientY - box.top) / box.height))]; };
        const paint = () => {
            ctx.clearRect(0, 0, 600, 600);
            ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#8E1F52';
            ctx.beginPath();
            points.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] * 600, p[1] * 600));
            ctx.stroke();
        };
        canvas.onpointerdown = e => { if (sent) return; canvas.setPointerCapture(e.pointerId); drawing = true; points = [at(e)]; hint.textContent = ''; paint(); };
        canvas.onpointermove = e => { if (drawing) { points.push(at(e)); paint(); } };
        canvas.onpointerup = () => {
            if (!drawing) return;
            drawing = false;
            const stroke = encodeStroke(points);
            if (stroke === '-') { hint.textContent = t('retry'); points = []; paint(); } else submit(stroke);
        };
        add(h('h2', {}, `${t('draw')}: ${t(s.shape)}`));
        add(clock);
        add(canvas);
        add(hint);
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (!sent && now >= end) submit(encodeStroke(points)); return !sent; });
    },
    shape_color_memory(add, s) {
        const sequence = s.sequence.split(/[^TQCSYRGB]+/).join('').match(/../g) || [];
        const title = h('h2', {}, t('memorize'));
        const stage = h('div', { className: 'shape' });
        const chosen = h('div', { className: 'big', style: 'font-size:2rem;min-height:2.4rem' });
        const pick = h('div', { className: 'grid', style: 'grid-template-columns:1fr 1fr' });
        const undo = h('button', { onclick: () => { if (entries.length) { const last = entries[entries.length - 1]; if (last[1] !== '-') last[1] = '-'; else entries.pop(); draw(); } } }, t('undo'));
        const entries = [];
        let sent = false, inputStart = 0;
        const submit = timedOut => {
            if (sent) return;
            sent = true;
            const elapsed = inputStart ? Math.min(30000, Math.round(performance.now() - inputStart)) : 30000;
            action('submit', `${elapsed}_${entries.map(e => e.join('')).join('.') || '-'}_${timedOut ? 1 : 0}`);
        };
        const draw = () => {
            chosen.replaceChildren(...entries.map(e => h('span', { style: `color:${COLORS[e[1]] || '#FFF6E9'}` }, SHAPES[e[0]])));
            const last = entries[entries.length - 1];
            const choosingShape = !last || last[1] !== '-';
            pick.replaceChildren(...(choosingShape
                ? Object.entries(SHAPES).map(([key, glyph]) => h('button', { onclick: () => { entries.push([key, '-']); draw(); } }, glyph))
                : Object.entries(COLORS).map(([key, hex]) => h('button', { style: `background:${hex};min-height:56px`, ariaLabel: key, onclick: () => {
                    last[1] = key;
                    if (entries.length >= sequence.length) submit(false); else draw();
                } }))));
        };
        add(title); add(stage); add(chosen);
        const start = performance.now();
        sequence.forEach((pair, i) => {
            later(i * 1250, () => { stage.textContent = SHAPES[pair[0]]; stage.style.color = COLORS[pair[1]]; });
            later(i * 1250 + 1000, () => { stage.textContent = ''; });
        });
        later(sequence.length * 1250, () => {
            inputStart = performance.now();
            title.textContent = t('repeat');
            stage.remove();
            app.append(pick, undo);
            draw();
        });
        animate(() => { if (inputStart && performance.now() - inputStart >= 30000) submit(true); return !sent; });
    },
    photo_color_hunt(add, s) {
        let sent = false;
        const clock = h('h2', {});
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
        add(h('h2', {}, t('photo')));
        add(h('div', { className: 'swatch', style: `background:#${HUNT[s.color].toString(16).padStart(6, '0')}` }));
        add(h('h1', {}, t(s.color)));
        add(clock);
        add(input);
        add(h('button', { onclick: () => input.click() }, t('takePhoto')));
        add(h('button', { onclick: () => { if (!sent) { sent = true; action('no_photo'); } } }, t('noPhoto')));
        const end = performance.now() + Number(s.remainingMs);
        animate(now => { clock.textContent = seconds(end - now); if (!sent && now >= end) { sent = true; action('no_photo'); } return !sent; });
    },
    recall_details(add, s) {
        const clock = h('h2', {});
        const body = h('div', { className: 'grid' });
        add(clock);
        add(body);
        const key = screenKey;
        fetch(`img/${encodeURIComponent(s.sceneId)}.json`).then(r => r.json()).then(scene => {
            if (screenKey !== key) return;
            const question = scene.questions.find(q => q.id === s.questionId) || scene.questions[0];
            let sent = false, answerStart = 0;
            const send = (type, payload) => { if (!sent) { sent = true; action(type, payload); } };
            body.replaceChildren(h('p', {}, t('look')), h('img', { className: 'scene', src: `img/${encodeURIComponent(s.sceneId)}.jpg`, alt: '' }));
            const start = performance.now();
            later(10000, () => {
                answerStart = performance.now();
                const order = question.options.map((_, i) => i).sort(() => Math.random() - 0.5);
                body.replaceChildren(h('h2', {}, question.prompt[LANG]), ...order.map(i => h('button', { onclick: () => send('answer', `${i}_${Math.round(performance.now() - answerStart)}`) }, question.options[i][LANG])));
            });
            animate(now => {
                clock.textContent = seconds(answerStart ? answerStart + 10000 - now : start + 10000 - now);
                if (answerStart && now - answerStart >= 10000) send('no_answer');
                return !sent;
            });
        });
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
    }[gameId]?.() ?? '';
}

function resultScreen(add, view) {
    const ranks = view.result?.ranks || [];
    // In spettatore i posti dei risultati sono quelli del round, non della stanza: si mostrano solo i punti.
    const order = view.names.map((_, i) => i).sort((a, b) => (ranks[a] ?? 99) - (ranks[b] ?? 99));
    add(h('h1', {}, t('results')));
    add(playerList(order.map(i => view.names[i]), i => {
        const seat = order[i];
        const row = view.state?.results.find(r => Number(r.seat) === seat);
        return `${detailOf(view.gameId, row)}  ${view.scores[seat] ?? 0} ${t('points')}`;
    }, order.indexOf(view.seat)));
    const thumbs = (view.state?.results || []).filter(r => r.thumb && r.thumb !== '-');
    if (thumbs.length) add(h('div', { className: 'thumbs' }, thumbs.map(r => h('figure', {}, h('img', { src: 'data:image/jpeg;base64,' + r.thumb, alt: '' }), h('figcaption', {}, view.names[Number(r.seat)] || '')))));
    add(h('p', { className: 'muted' }, t('wait')));
}

function spectatorScreen(add, view) {
    add(h('h1', {}, t('spectator')));
    view.names.forEach((name, seat) => {
        if (seat === view.seat) return;
        add(h('h2', {}, name));
        add(h('div', { className: 'row' },
            h('button', { onclick: () => sendWire(encodeVote(seat)) }, t('vote')),
            h('button', { onclick: () => sendWire(encodeInterfere(seat, 'SPLASH')) }, t('splash')),
            h('button', { onclick: () => sendWire(encodeInterfere(seat, 'VIBRATE')) }, t('buzz'))));
    });
}

entry();
if (/^Z[A-HJ-NP-Z2-9]{4}$/.test(code) && (TV || myName)) app.querySelector('button').click();
