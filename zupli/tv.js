// Schermo TV: un palco 1920x1080 scalato sulla finestra, ricostruito dai mockup.
// Usa i globali di protocol.js, tvart.js e game.js (LANG, t, detailOf).
'use strict';
const TVT = {
    it: {
        enter: 'Entrate con questo codice', of: '{1} di {2}', hi: 'Ciao {1}!', players: 'Giocatori', racing: 'In gara', thisRound: 'Questa manche', standings: 'Classifica',
        round: 'Manche {1}', hold: 'Tenete premuto sul telefono', seconds: 'secondi', noPeek: 'niente\nsbirciate!', finished: 'di {1} finiti', getReady: 'si parte tra',
        eyes: 'occhi\nal telefono', stop: 'Stop!', andNow: 'e adesso...', points: 'punti', who: 'Chi ha vinto?', or: 'o', wins: 'Vince {1}!', winMany: 'Vincono {1}!', and: ' e ', tie: 'Pari merito!', nobody: 'Nessun vincitore!', offline: 'In attesa del telefono che ospita',
        slogans: {
            fast_tap_f1: ['Si spengono?\nTocca', 'subito!'], tap_target_seconds: ['Conta a mente\ne fermati a', '{1} secondi'], lowest_unique_number: ['Scegli il più\nbasso, ma', 'unico!'],
            mash_tap_circle: ['Tocca il centro', 'a raffica!'], draw_shape: ['Ricalca senza\nstaccare', 'il dito'], photo_color_hunt: ['Trova e\nfotografa il', '{1}'],
            shape_color_memory: ['Guarda bene\ne ricorda', 'l’ordine'], shape_color_memory2: ['Rimettile\nnel giusto', 'ordine'], recall_details: ['Ricordati ogni', 'dettaglio'], recall_details2: ['Leggi bene e', 'rispondi!'], quiz: ['Rispondi dal', 'telefono!'],
        },
        colors: { RED: 'rosso', BLUE: 'blu', GREEN: 'verde', YELLOW: 'giallo', ORANGE: 'arancione', PURPLE: 'viola', PINK: 'rosa', WHITE: 'bianco', BLACK: 'nero', BROWN: 'marrone', GRAY: 'grigio' },
    },
    en: {
        enter: 'Join with this code', of: '{1} of {2}', hi: 'Hi {1}!', players: 'Players', racing: 'Playing', thisRound: 'This round', standings: 'Standings',
        round: 'Round {1}', hold: 'Hold the button on your phone', seconds: 'seconds', noPeek: 'no\npeeking!', finished: 'of {1} done', getReady: 'starting in',
        eyes: 'eyes on\nyour phone', stop: 'Stop!', andNow: 'and now...', points: 'points', who: 'Who won?', or: 'or', wins: '{1} wins!', winMany: '{1} win!', and: ' and ', tie: 'It’s a tie!', nobody: 'No winner!', offline: 'Waiting for the host phone',
        slogans: {
            fast_tap_f1: ['Lights out?\nTap', 'now!'], tap_target_seconds: ['Count in your head\nand stop at', '{1} seconds'], lowest_unique_number: ['Pick the lowest,\nbut', 'unique!'],
            mash_tap_circle: ['Tap the centre', 'non-stop!'], draw_shape: ['Trace it without\nlifting', 'your finger'], photo_color_hunt: ['Find and\nshoot something', '{1}'],
            shape_color_memory: ['Watch closely,\nremember', 'the order'], shape_color_memory2: ['Put them back\nin the right', 'order'], recall_details: ['Remember every', 'detail'], recall_details2: ['Read it and', 'answer!'], quiz: ['Answer on your', 'phone!'],
        },
        colors: { RED: 'red', BLUE: 'blue', GREEN: 'green', YELLOW: 'yellow', ORANGE: 'orange', PURPLE: 'purple', PINK: 'pink', WHITE: 'white', BLACK: 'black', BROWN: 'brown', GRAY: 'grey' },
        cards: {
            fast_tap_f1: ['Watch the lights\non your phone', 'Lights out?\nTap now!', 'Tap too early\nand you’re out'],
            tap_target_seconds: ['Here is the time\nto guess', 'Then it hides:\ncount in your head', 'Press Stop\nwhen it’s time'],
            lowest_unique_number: ['Pick a number\nin secret', 'The lowest picked\nby one wins', 'Same as someone?\nBurnt!'],
            mash_tap_circle: ['Tap the centre\nnon-stop', 'Halfway the count\ndisappears', 'Most taps\nwins'],
            draw_shape: ['Look closely\nat the shape', 'Touch and it’s gone:\ngo from memory', 'Lift your finger\nand start over'],
            photo_color_hunt: ['We give you\na colour', 'Find it around\nyou and shoot', 'The closer it is,\nthe more points'],
            shape_color_memory: ['Watch the shapes,\none at a time', 'Then pick\nshape and colour', 'Put them all\nin order'],
            recall_details: ['Look at the picture\nfor 10 seconds', 'It disappears:\nwhat do you recall?', 'Answer within\n10 seconds'],
            quiz: ['Read the\nquestion', 'Pick one of\nfour answers', 'The faster,\nthe more points'],
        },
    },
}[LANG];
// I nomi dei giochi dei mockup; in inglese valgono quelli che manda l'app.
// Il quiz non ha un disegno nei mockup: carte e icona nello stesso stile, costruite qui.
TV_ART.quiz = {
    name: 'Quiz', color: '#0E7C86', panelIconBg: '#0E7C86', panel: '',
    icon: '<svg width="94" height="94" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v18" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M6 4c4-2 5 1 7 .5s4 1.500 7 .5v8c-3 1-5-1-7-.5s-3-2.500-7-.5Z" fill="#fff"/></svg>',
    cards: ['Leggi la\ndomanda', 'Scegli una delle\nquattro risposte', 'Più sei veloce,\npiù punti fai'].map((text, i) =>
        `<div style="position:absolute;left:${60 + i * 420}px;top:300px;width:380px;height:520px;border-radius:48px;background:#FFF1E0;color:#4A1F10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center"><b style="font-size:150px;line-height:1;color:#0E7C86">${i + 1}</b><p style="margin:0;font-size:46px;line-height:58px;font-weight:800;white-space:pre-line">${text}</p></div>`).join(''),
};
TV_ART.quiz.panelIcon = TV_ART.quiz.icon;

const gameTitle = data => (LANG === 'it' ? TV_ART[data.gameId].name : data.title);
const TV_LOOKS = ['#FF3EA5', '#F2E04A', '#FF8C69', '#17D9C6', '#7B5CFF', '#3FA9FF', '#14B87A'];

const tvText = (text, ...args) => args.reduce((s, a, i) => s.replace(`{${i + 1}}`, a), text);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lines = s => esc(s).replace(/\n/g, '<br>');
const at = (css, inner = '', attrs = '') => `<div style="position:absolute;${css}" ${attrs}>${inner}</div>`;

const tv = { key: '', clock: null, timers: [], deadline: null, total: 0, names: null, newest: '', data: null, stage: null };

function face(color) {
    return `<svg width="100%" height="100%" viewBox="0 0 38 38" style="display:block" aria-hidden="true"><circle cx="19" cy="19" r="19" fill="${color}"/>`
        + '<circle cx="13" cy="17" r="4.5" fill="#fff"/><circle cx="25" cy="17" r="4.5" fill="#fff"/><circle cx="14" cy="18" r="2.4" fill="#2B120A"/><circle cx="26" cy="18" r="2.4" fill="#2B120A"/>'
        + '<path d="M14 27q5 3.5 10 0" fill="none" stroke="#2B120A" stroke-width="2.6" stroke-linecap="round"/></svg>';
}
const faceOf = (data, seat) => face(TV_LOOKS[(data.looks[seat] ?? seat) % TV_LOOKS.length]);

const BLOBS = '<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0" aria-hidden="true"><path d="M0 120C190 200 230 420 120 560S60 800 0 850ZM1920 330C1700 390 1660 600 1770 750S1860 960 1920 1000ZM760 0C820 100 1130 110 1210 0Z" fill="#96154F"/></svg>';

/** Colonna di destra: dieci righe che ruotano; [rows] = {rank, seat, name, value, delta, off, hot, hidden}. */
function sidebar(data, title, rows, filler = 0) {
    const pages = Math.max(1, Math.ceil(rows.length / 10));
    const hot = rows.findIndex(r => r.hot);
    const page = hot >= 0 ? Math.floor(hot / 10) : Math.floor(Date.now() / 5000) % pages;
    const shown = rows.slice(page * 10, page * 10 + 10);
    const row = r => `<div class="tv-row${r.hot ? ' hot' : ''}${r.off ? ' off' : ''}"><span class="rank">${r.rank}</span>`
        + (r.hidden ? '<span class="face q">?</span>' : `<span class="face">${faceOf(data, r.seat)}</span><span class="who">${esc(r.name)}</span><span class="delta ${r.delta > 0 ? 'up' : ''}">${r.delta ? (r.delta > 0 ? '▲' : '▼') + Math.abs(r.delta) : r.gain || ''}</span><span class="val">${r.value ?? ''}</span>`)
        + '</div>';
    const empty = Math.max(0, Math.min(filler, 10) - shown.length);
    const range = `${page * 10 + 1}-${Math.min(page * 10 + 10, Math.max(rows.length, filler))}`;
    const dots = pages > 1 ? '<span class="dots">' + Array.from({ length: pages }, (_, i) => `<i class="${i === page ? 'on' : ''}"></i>`).join('') + '</span>' : '';
    return `<div class="tv-side"><div class="tv-side-head"><span>${title}</span><span class="peach">${range}${dots}</span></div>`
        + shown.map(row).join('') + '<div class="tv-row empty"><span class="ring"></span></div>'.repeat(empty) + '</div>';
}

/** Posti ordinati per punti di serie; chi è fuori dalla manche è spento. */
function standingRows(data) {
    return data.names.map((name, seat) => ({ seat, name, value: data.totals[seat] ?? 0, off: data.out[seat] || !data.connected[seat] }))
        .sort((a, b) => b.value - a.value).map((r, i) => ({ ...r, rank: i + 1 }));
}

function stageKey(data) {
    const phase = data.state?.phase || '';
    if (data.finished && data.state) return `result ${data.round} ${data.result?.join('|')}`;
    if (data.phase === 'LOBBY') return 'lobby';
    if (data.phase === 'SERIES_END') return 'series';
    if (phase === 'HOLD') return `hold ${data.gameId} ${data.round}`;
    return `play ${data.gameId} ${data.round} ${playStep(data)}`;
}

/** Passo della manche: conto alla rovescia oppure gioco (memoria e ricordo hanno due momenti). */
function playStep(data) {
    if (data.state?.phase === 'COUNTDOWN') return 'countdown';
    const second = data.gameId === 'shape_color_memory' || data.gameId === 'recall_details';
    return second && tv.secondStep ? 'second' : 'first';
}

function header(data) {
    const art = TV_ART[data.gameId];
    return at('left:70px;top:50px;display:flex;align-items:center;gap:34px',
        `<span class="tv-icon" style="background:${art.color}">${art.icon}</span><span style="font-size:96px;line-height:1.1;font-weight:800;white-space:nowrap">${esc(gameTitle(data))}</span>`)
        + roundTag(data);
}
const roundTag = data => at('left:930px;width:350px;top:58px;text-align:right;font-size:50px;line-height:60px;font-weight:800;color:#FFC58A',
    `${tvText(TVT.round, data.round || 1)}<br><span style="letter-spacing:5px;color:#FFF1E0">${esc(data.code)}</span>`);

function lobbyStage(data) {
    const tilts = [-4, 3, -2, 4, -3];
    const tiles = [...data.code].map((c, i) => `<span class="tv-tile" style="transform:rotate(${tilts[i % 5]}deg)">${esc(c)}</span>`).join('');
    const newest = tv.newest >= 0 ? data.names[tv.newest] : null;
    return BLOBS
        + at('left:64px;top:34px;width:250px;height:116px', TV_ART.logo)
        + at('left:0;top:190px;width:1310px;text-align:center;font-size:82px;font-weight:800', TVT.enter)
        + at('left:0;width:1310px;top:320px;display:flex;justify-content:center;gap:28px', tiles)
        + at('left:760px;width:510px;top:74px;text-align:right;font-size:60px;font-weight:800;color:#FFC58A', tvText(TVT.of, data.names.length, data.max))
        + (newest ? at('left:0;top:670px;width:1310px;height:240px;display:flex;align-items:center;justify-content:center;gap:46px',
            `<span style="width:230px;height:230px">${faceOf(data, tv.newest)}</span><span style="font-size:108px;font-weight:800">${esc(tvText(TVT.hi, newest))}</span>`) : '')
        + sidebar(data, TVT.players, data.names.map((name, seat) => ({ seat, name, rank: '–', off: !data.connected[seat] })), data.max);
}

function holdStage(data) {
    const art = TV_ART[data.gameId];
    return BLOBS + header(data) + art.cards
        + at('left:60px;top:884px;width:1220px', `<div style="display:flex;justify-content:space-between;font-size:52px;line-height:62px;font-weight:800"><span>${TVT.hold}</span><span class="peach" id="tv-ready"></span></div><div class="tv-bar wide"><div id="tv-ready-bar"></div></div>`)
        + sidebar(data, TVT.racing, standingRows(data));
}

/** Le carte del mockup sono in italiano: in inglese si sostituiscono solo le didascalie. */
function translateCards(data) {
    if (!TVT.cards) return;
    tv.stage.querySelectorAll('p').forEach((p, i) => { if (TVT.cards[data.gameId]?.[i]) p.innerHTML = lines(TVT.cards[data.gameId][i]); });
}

/** Bandiera, domanda e risposte: mai chi ha scelto cosa prima della fine. */
function quizStage(data) {
    const s = data.state;
    const options = s.options.map((option, i) => `<div style="background:#FFF1E0;color:#4A1F10;border-radius:36px;display:grid;place-items:center;text-align:center;padding:10px;font-size:${option.length > 36 ? 40 : 52}px;line-height:${option.length > 36 ? 46 : 58}px;font-weight:800;${s.correctIndex < 0 ? '' : i === Number(s.correctIndex) ? 'background:#148A4E;color:#fff' : 'opacity:.35'}">${esc(option)}</div>`).join('');
    // Senza immagine la domanda prende tutto il riquadro in alto.
    const text = !s.flag;
    return BLOBS + header(data)
        + (text ? at('left:60px;top:200px;width:880px;height:550px;background:#FFF1E0;color:#4A1F10;border-radius:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;padding:40px;box-sizing:border-box;text-align:center;font-weight:800',
            (s.category === 'cocktails' ? '<span style="font-size:36px;background:#F2A93B;border-radius:40px;padding:2px 30px">🍸 Cocktail</span>' : '')
            + `<span style="font-size:66px;line-height:80px">${esc(s.prompt)}</span>`)
        : at(`left:60px;top:200px;width:880px;height:470px;background:${s.map ? 'transparent' : '#B9B7BD'};border-radius:40px;display:grid;place-items:center`,
            !s.flag ? '' : s.map ? `<img src="${s.flag}" alt="" style="width:828px;height:466px;border-radius:32px;border:2px solid #FFF1E0">`
                : `<img src="${s.flag}" alt="" style="width:820px;height:420px;object-fit:contain">`)
        + at('left:60px;top:680px;width:1220px;text-align:center;font-size:58px;line-height:70px;font-weight:800', esc(s.prompt)))
        + at('left:60px;top:770px;width:1220px;height:270px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:125px;gap:20px', options)
        + at('left:960px;top:260px;width:320px;height:240px;display:grid;place-items:center', '<span id="tv-big" class="tv-big quiz"></span>', 'role="timer"')
        + at('left:960px;top:500px;width:320px;text-align:center;font-size:44px;line-height:52px;font-weight:800;color:#FFC58A;white-space:pre-line', '', 'id="tv-under"')
        + (s.correctIndex < 0 ? at('left:970px;top:630px;width:300px', '<div class="tv-bar"><div id="tv-time-bar"></div></div>', 'id="tv-time"') : '')
        + sidebar(data, TVT.racing, standingRows(data));
}

function playStage(data) {
    if (data.gameId === 'quiz' && data.state.phase !== 'COUNTDOWN') return quizStage(data);
    const art = TV_ART[data.gameId];
    const step = playStep(data);
    const key = data.gameId + (step === 'second' ? '2' : '');
    let [small, big] = TVT.slogans[key] || ['', ''];
    big = tvText(big, data.gameId === 'photo_color_hunt' ? TVT.colors[data.state.color] || data.state.color.toLowerCase() : data.state.targetSec || '');
    const name = gameTitle(data);
    const title = name.length > 14 ? name.replace(/^(Tap dopo|Forme) /, '$1\n').replace(/^(Ricorda) /, '$1\n') : name;
    const bigSize = big.length > 9 ? 120 : 160;
    return BLOBS + art.panel
        + at('left:70px;top:50px;display:flex;align-items:center;gap:34px;color:#fff',
            `<span class="tv-icon" style="background:${art.panelIconBg}">${art.panelIcon}</span><span style="font-size:72px;line-height:80px;font-weight:800;white-space:nowrap">${lines(title)}</span>`)
        + at('left:40px;top:436px;width:710px;height:432px;display:flex;flex-direction:column;justify-content:center;text-align:center;font-weight:800;color:#fff;white-space:nowrap',
            `<span style="font-size:88px;line-height:104px">${lines(small)}</span><span style="font-size:${bigSize}px;line-height:${bigSize + 20}px">${lines(big)}</span>`, 'role="status"')
        + roundTag(data)
        + at('left:850px;top:300px;width:440px;height:400px;display:grid;place-items:center', '<span id="tv-big" class="tv-big"></span>', 'role="timer"')
        + at('left:850px;top:690px;width:440px;text-align:center;font-size:66px;line-height:80px;font-weight:800;color:#FFC58A;white-space:pre-line', '', 'id="tv-under"')
        + at('left:890px;top:860px;width:360px', '<div class="tv-bar"><div id="tv-time-bar"></div></div>', 'id="tv-time"')
        + sidebar(data, TVT.racing, standingRows(data));
}

/** Secondi totali del momento di gioco; 0 = nessun limite da mostrare. */
function stepSeconds(data) {
    const s = data.state;
    if (s.phase === 'COUNTDOWN') return 3;
    switch (data.gameId) {
        case 'mash_tap_circle': return Number(s.durationSec) || 0;
        case 'draw_shape': return 10;
        case 'lowest_unique_number': return 10;
        case 'photo_color_hunt': return 25;
        case 'recall_details': return 10;
        case 'quiz': return Number(s.timerSec) || 0;
        default: return 0;
    }
}

function startClock(data) {
    const s = data.state;
    const now = performance.now();
    const left = Number(s.phase === 'COUNTDOWN' ? s.countdownMs : s.remainingMs);
    tv.total = stepSeconds(data) * 1000;
    tv.deadline = left > 0 ? now + left : tv.total ? now + tv.total : null;
    if (s.phase !== 'COUNTDOWN' && data.gameId === 'shape_color_memory' && !tv.secondStep) {
        const show = (s.sequence || '').split(',').filter(Boolean).length * 1250 || 7500;
        tv.timers.push(setTimeout(() => { tv.secondStep = true; drawTv(); }, show));
    }
    if (s.phase !== 'COUNTDOWN' && data.gameId === 'recall_details' && !tv.secondStep) {
        tv.timers.push(setTimeout(() => { tv.secondStep = true; drawTv(); }, 10000));
    }
}

/** Aggiorna solo ciò che cambia durante la manche, senza rifare la scena. */
function tick() {
    const data = tv.data;
    if (!data?.state || data.finished) return;
    const byId = id => tv.stage.querySelector('#' + id);
    const ready = byId('tv-ready');
    if (ready) {
        const count = data.state.holding.length;
        ready.textContent = tvText(TVT.of, count, data.playing.length);
        byId('tv-ready-bar').style.width = `${100 * count / Math.max(1, data.playing.length)}%`;
    }
    const big = byId('tv-big');
    if (!big) return;
    const countdown = data.state.phase === 'COUNTDOWN';
    const left = tv.deadline ? Math.max(0, tv.deadline - performance.now()) : 0;
    let text, under, bar = tv.total && tv.deadline ? left / tv.total : null;
    if (countdown) [text, under] = [Math.max(1, Math.ceil(left / 1000)), TVT.getReady];
    else if (data.gameId === 'fast_tap_f1') [text, under] = ['', TVT.eyes];
    else if (data.gameId === 'tap_target_seconds') [text, under] = ['?', TVT.noPeek];
    else if (data.gameId === 'shape_color_memory' && tv.secondStep) {
        [text, under] = [data.state.done.length, tvText(TVT.finished, data.playing.length)];
        bar = data.state.done.length / Math.max(1, data.playing.length);
    } else if (!tv.total) [text, under] = [data.state.done.length, tvText(TVT.finished, data.playing.length)];
    else if (left <= 0) [text, under] = [TVT.stop, TVT.andNow];
    else [text, under] = [Math.ceil(left / 1000), TVT.seconds];
    if (data.gameId === 'fast_tap_f1' && !countdown) {
        if (!big.firstElementChild) big.innerHTML = TV_ART.lights.replace(/width="\d+" height="\d+"/, 'width="420" height="163"');
        bar = null;
    } else {
        big.textContent = text;
        big.style.fontSize = String(text).length > 2 ? '150px' : '';
        big.classList.toggle('hurry', !countdown && text !== '?' && tv.total > 0 && left > 0 && left <= 3000);
    }
    byId('tv-under').textContent = under;
    byId('tv-time').style.visibility = bar === null ? 'hidden' : '';
    if (bar !== null) byId('tv-time-bar').style.width = `${100 * bar}%`;
}

/** Risultato della manche, per posto in stanza. */
function outcome(data) {
    const [ranks, scores, performance_, bonuses] = data.result;
    return data.playing.map((seat, i) => {
        const row = data.state.results.find(r => Number(r.seat) === i);
        return { seat, name: data.names[seat], rank: ranks[i], score: scores[i] ?? 0, base: performance_?.[i] ?? scores[i] ?? 0, bonus: bonuses?.[i] ?? 0,
            detail: row ? detailOf(data.gameId, row) : '' };
    }).sort((a, b) => a.rank - b.rank);
}

function revealStage(data, order, index) {
    const player = order[index];
    const rows = order.map((p, i) => ({ seat: p.seat, name: p.name, rank: p.rank, value: p.score, gain: p.bonus ? '+' + p.bonus : '', hidden: i < index, hot: i === index }));
    return '<div class="tv-dark"></div>'
        + at('left:0;width:1310px;top:60px;text-align:center;font-size:140px;font-weight:800;color:#F2A93B', `${player.rank}°`)
        + at('left:470px;top:270px;width:370px;height:370px;animation:entra .4s ease-out', faceOf(data, player.seat))
        + at('left:0;width:1310px;top:680px;text-align:center;font-size:130px;font-weight:800', esc(player.name))
        + at('left:0;width:1310px;top:860px;text-align:center;font-size:58px;font-weight:800;color:#FFC58A', `${esc(player.detail)}&nbsp;&nbsp; ${player.score} ${TVT.points}`)
        + sidebar(data, TVT.thisRound, rows);
}

function finalistsStage(data, order) {
    const spot = (player, x) => at(`left:${x}px;top:220px;width:420px;height:760px;text-align:center`,
        `<div class="tv-spot"></div><div style="position:relative;width:300px;height:300px;margin:120px auto 30px">${faceOf(data, player.seat)}</div><div style="position:relative;font-size:96px;font-weight:800">${esc(player.name)}</div>`);
    const rows = order.map((p, i) => ({ seat: p.seat, name: p.name, rank: p.rank, value: p.score, hidden: i < 2 }));
    return '<div class="tv-dark"></div>'
        + at('left:0;width:1310px;top:60px;text-align:center;font-size:120px;font-weight:800', TVT.who)
        + spot(order[1], 130) + spot(order[0], 760)
        + at('left:600px;width:110px;top:520px;text-align:center;font-size:90px;font-weight:800;color:#FFC58A', TVT.or)
        + sidebar(data, TVT.thisRound, rows);
}

const CROWN = '<svg width="150" height="110" viewBox="0 0 32 24" aria-hidden="true"><path d="M3 6l7 5 6-9 6 9 7-5-3 15H6Z" fill="#FFF1E0" stroke="#4A1F10" stroke-width="1.6" stroke-linejoin="round"/></svg>';

/** "Vince Ada!" oppure, a pari merito, "Vincono Ada e Bo!". */
function winTitle(best) {
    const first = best.filter(p => p.rank === best[0].rank).map(p => p.name);
    if (first.length === 1) return tvText(TVT.wins, first[0]);
    return first.length > 2 ? TVT.tie : tvText(TVT.winMany, first.slice(0, -1).join(', ') + TVT.and + first.at(-1));
}

/** Podio: i primi tre di [best] e la classifica di serie a destra. */
function podiumStage(data, best, won) {
    const spots = [[1, 70, 280], [0, 470, 430], [2, 870, 200]];
    const block = ([i, x, height]) => {
        const p = best[i];
        if (!p) return '';
        const size = i === 0 ? 260 : 210;
        return at(`left:${x}px;bottom:70px;width:370px;text-align:center`,
            (i === 0 ? CROWN : '') + `<div style="width:${size}px;height:${size}px;margin:0 auto">${faceOf(data, p.seat)}</div><div style="font-size:66px;font-weight:800">${esc(p.name)}</div>`
            + `<div class="tv-step s${i}" style="height:${height}px"><b>${i + 1}</b><span>${p.label}</span></div>`);
    };
    const confetti = Array.from({ length: 90 }, (_, i) => `<i style="left:${(i * 137) % 1300}px;top:${(i * 59) % 420}px;background:${TV_LOOKS[i % 7]};animation-delay:${(i % 10) / 10}s"></i>`).join('');
    const before = [...data.names.keys()].sort((a, b) => (data.totals[b] - (data.gain[b] || 0)) - (data.totals[a] - (data.gain[a] || 0)));
    const rows = standingRows(data).map(r => ({ ...r, delta: before.indexOf(r.seat) + 1 - r.rank, hot: won && r.seat === best[0]?.seat }));
    return BLOBS + `<div class="tv-confetti">${confetti}</div>`
        + at('left:0;width:1310px;top:30px;text-align:center;white-space:nowrap;line-height:180px;font-weight:800', `<span style="font-size:${(won ? winTitle(best) : TVT.nobody).length > 17 ? 88 : 130}px">${esc(won ? winTitle(best) : TVT.nobody)}</span>`)
        + spots.map(block).join('') + sidebar(data, TVT.standings, rows);
}

function runReveal(data) {
    const order = outcome(data);
    const won = order.length > 0 && order.some(p => p.score > 0);
    data.gain = {};
    order.forEach(p => { data.gain[p.seat] = p.score; });
    const best = order.map(p => ({ ...p, label: p.bonus ? `${p.base} +${p.bonus} (${p.score})` : String(p.score) }));
    let delay = 0;
    const later = (ms, draw) => { tv.timers.push(setTimeout(draw, delay)); delay += ms; };
    // Prima la risposta giusta, poi la classifica.
    if (data.gameId === 'quiz') later(7000, () => {
        const s = tv.data.state;
        tv.stage.innerHTML = quizStage(tv.data) + at('left:60px;top:680px;width:1220px;height:360px;background:#4A1F10;border-radius:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;text-align:center;padding:30px;box-sizing:border-box;font-weight:800',
            `<span style="font-size:120px;line-height:140px;color:#F2A93B">${esc(s.options[s.correctIndex] || '')}</span>`);
    });
    if (won) {
        const step = order.length > 10 ? 1100 : 1800;
        for (let i = order.length - 1; i >= 2; i--) later(step, () => { tv.stage.innerHTML = revealStage(tv.data, order, i); });
        if (order.length > 1) later(3000, () => { tv.stage.innerHTML = finalistsStage(tv.data, order); });
    }
    later(0, () => { tv.finalStage = () => podiumStage(tv.data, best, won); tv.stage.innerHTML = tv.finalStage(); });
}

function ensureStage() {
    if (tv.stage) return;
    document.body.classList.add('tv-mode');
    tv.stage = document.createElement('div');
    tv.stage.id = 'stage';
    const status = document.createElement('p');
    status.id = 'status';
    status.setAttribute('role', 'status');
    document.body.append(tv.stage, status);
    document.getElementById('app').replaceChildren();
    const fit = () => tv.stage.style.transform = `translate(-50%,-50%) scale(${Math.min(innerWidth / 1920, innerHeight / 1080)})`;
    addEventListener('resize', fit);
    fit();
    tv.clock = setInterval(() => {
        tick();
        // Le pagine della classifica girano da sole anche quando non arrivano messaggi.
        const page = Math.floor(Date.now() / 5000);
        if (page !== tv.page) { tv.page = page; refreshSidebar(); }
    }, 100);
}

function refreshSidebar() {
    const data = tv.data;
    const side = tv.stage?.querySelector('.tv-side');
    if (!data || !side) return;
    const box = document.createElement('div');
    if (tv.key === 'lobby') box.innerHTML = sidebar(data, TVT.players, data.names.map((name, seat) => ({ seat, name, rank: '–', off: !data.connected[seat] })), data.max);
    else if (tv.key.startsWith('hold') || tv.key.startsWith('play')) box.innerHTML = sidebar(data, TVT.racing, standingRows(data));
    else return;
    side.replaceWith(box.firstChild);
}

/** Riceve il messaggio 'tv' del protocollo; senza argomenti ridisegna l'ultimo. */
function drawTv(message) {
    ensureStage();
    if (message) {
        if (!message.room) return;
        const data = { ...message.room, gameId: message.gameId, title: message.title, phase: message.phase, finished: message.finished, gain: {} };
        const before = tv.names;
        // Il saluto va a chi è appena entrato.
        if (!before) tv.newest = data.names.length > 1 ? data.names.length - 1 : -1;
        else data.names.forEach((name, seat) => { if (!before.includes(name)) tv.newest = seat; });
        tv.names = data.names;
        const newRound = !tv.data || tv.data.round !== data.round || tv.data.gameId !== data.gameId || data.state?.phase === 'HOLD';
        if (newRound) tv.secondStep = false;
        tv.data = data;
    }
    const data = tv.data;
    if (!data || !TV_ART[data.gameId]) return;
    const key = stageKey(data);
    if (key === tv.key) {
        // Il tempo rimasto lo decide il telefono che ospita.
        const left = Number(data.state?.phase === 'COUNTDOWN' ? data.state.countdownMs : data.state?.remainingMs);
        if (message && left > 0) tv.deadline = performance.now() + left;
        if (key === 'lobby') tv.stage.innerHTML = lobbyStage(data);
        else if (key === 'series' || (key.startsWith('result') && tv.finalStage)) tv.finalStage && (tv.stage.innerHTML = tv.finalStage());
        else refreshSidebar();
        return tick();
    }
    tv.timers.forEach(clearTimeout);
    tv.timers = [];
    tv.finalStage = null;
    tv.key = key;
    if (key === 'lobby') tv.stage.innerHTML = lobbyStage(data);
    else if (key === 'series') {
        // In Survival l'ordine finale non è quello dei punti: lo decide il telefono che ospita.
        const order = data.ranking || [];
        const place = seat => (order.includes(seat) ? order.indexOf(seat) : order.length);
        const best = standingRows(data).sort((a, b) => place(a.seat) - place(b.seat)).map((r, i) => ({ ...r, rank: i + 1, label: String(r.value) }));
        tv.finalStage = () => podiumStage(tv.data, best, best[0]?.value > 0);
        tv.stage.innerHTML = tv.finalStage();
    } else if (key.startsWith('result')) runReveal(data);
    else if (key.startsWith('hold')) {
        tv.stage.innerHTML = holdStage(data);
        translateCards(data);
    } else {
        tv.stage.innerHTML = playStage(data);
        startClock(data);
    }
    tick();
}
